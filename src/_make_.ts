/**                                                                       @about
@file: _make_.ts (make regen)
@desc: cuz whoses got time to make 192 pages of ESlint rule docs by hand
       1. config/updates index.ts imports/exports
       2. config/updates Makefile test targets
       3. updates/builds readme toc and such
       4. builds/writes out all ./docs
***                                                                           */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  pretty,
  META,
} from './_utils_';
import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
  MID_MIS_CONFIG,
} from './rule';


// -----------------------------------------------------------------------------
// constants
// -----------------------------------------------------------------------------
const OUT_DIR = `./${META.docs}`;
const IS_DRY = !!(process.argv.includes('--dry') ?? false);

const TB = String.fromCharCode(9); // tab
const NL = String.fromCharCode(10); // newline
const COL = process.stdout.columns;

const PATH_DIR = path.dirname(fileURLToPath(import.meta.url));
const PATH_ROOT = path.resolve(path.join(PATH_DIR, '../'));
const PATH_OUT = path.join(PATH_ROOT, OUT_DIR);
const PATH_README = path.join(PATH_ROOT, 'README.md');
const PATH_MAKE = path.join(PATH_ROOT, 'Makefile');

const PATH_INDEX = path.join(PATH_DIR, 'index.ts');
const INDEX = fs.readFileSync(PATH_INDEX).toString();

const PATH_UNTESTED_DIR = 'untested';
const PATH_UNTESTED = path.join(PATH_DIR, `./${PATH_UNTESTED_DIR}`);
const UNTESTED_RULES = fs.readdirSync(PATH_UNTESTED)
  .filter(v => !v.includes('.test'))
  .map(v => path.join(PATH_UNTESTED, v));

const PATH_TESTED_DIR = 'tested';
const PATH_TESTED = path.join(PATH_DIR, `./${PATH_TESTED_DIR}`);
const TESTED_RULES = fs.readdirSync(PATH_TESTED)
  .filter(v => !v.includes('.test'))
  .map(v => path.join(PATH_TESTED, v));

const toHtmlCmt = (val: string) => `<!-- ${val} -->`;
const toJsCmt = (val: string) => `/* ${val} */`;

// text splt into two at AUTO_GEN:SPLIT_PART
const KEY_AG = 'AUTO_GEN';
const PATH_DOC_TMPL = path.join(PATH_DIR, './_make_.txt');
const [DOC_TMPL,
  DOC_TOC_TMPL] = fs.readFileSync(PATH_DOC_TMPL)
  .toString()
  .split(toHtmlCmt(`${KEY_AG}:SPLIT_PART`))
  .filter(Boolean)
  .map(v => NL + v.trim() + NL);
if (!DOC_TMPL) { throw new Error(`DOC_TMPL undefined; should never happen -> check: ${PATH_DOC_TMPL}`); }

// -----------------------------------------------------------------------------
// types
// -----------------------------------------------------------------------------
type Struc = {
  id: string;
  path: string;
  docs: string;
  tested: boolean;
  targets: string[];
  pass: Record<string, string[]>;
  fail: Record<string, string[]>;
};

type ParsedData = {
  tbit: string;
  note: string;
  docs: string;
  targ: string;
  alias: string;
  alt: string;
};

type Data = ParsedData & {
  id: string;
  note?: string;
  max: number;
  targets: string[];
};

type DirtyData = {
  // if name starts with "doc" its used for doc gen
  name?: string;
  rule: string;
  options: {
    max: number;
  }[];
  errors: {
    messageId: string;
    data: {
      count: number;
      max: number;
    };
  }[];
  code: string;
  output: string;
};


// -----------------------------------------------------------------------------
// misc helpers
// -----------------------------------------------------------------------------
const ansi = pretty();

const toEntries = <T extends object>(obj: T): [keyof T, T[keyof T]][] =>
  Object.entries(obj) as [keyof T, T[keyof T]][];
const fromEntries = <K extends string | number | symbol, V>(
  entries: Iterable<readonly [K, V]>,
): Record<K, V> => Object.fromEntries(entries) as Record<K, V>;

const nl = (num = 1) => ''.padStart(num, NL);
const log = {
  _flag: IS_DRY ? ansi.bold('[IS_DRY]') : '',
  _ctx: '',
  _prv: '',
  init: (id = 'id', isCtx = false, isPrvDone = !isCtx) => {
    isPrvDone && log._prv && log.done(log._prv);
    console.log(log._flag + ansi.blue.bold(`[INIT]${log._ctx} ${id}`));
    log._ctx = isCtx ? `[${id}]` : log._ctx;
    log._prv = isCtx ? '' : log._prv ? log._prv : id;
  },
  done: (done: string | null = null) => {
    log._prv = log._prv === done ? '' : log._prv;
    log._ctx = log._ctx && done === log._ctx.slice(1, -1) ? '' : log._ctx;
    done && console.log(log._flag + ansi.cyan.bold(`[DONE]${log._ctx} ${done}`));
  },
  ectx: (val: unknown) => {
    const line = NL + ansi.gray.bold(''.padStart(COL, '!')) + NL;
    console.log(line);
    console.error(val);
    console.log(line);
  },
};

const toId = (v = '') => path.basename(v)
  ?.replace('rule-', '')
  ?.split('.')
  ?.shift() ?? '_';

const toDashyCase = (val = '') => val
  .trim()
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
  .replace(/[\s_]+/g, '-')
  .toLowerCase();

const toPascyCase = (val = '') => val
  .trim()
  .split(/[\s_-]|(?=[A-Z])/)
  .map(word => word.replace(/[^\w\s]/g, ''))
  .filter(Boolean)
  .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  .join('');

const toJsConstCase = (val = '', prefix = 'rule') =>
  `${prefix}${toPascyCase(val).replace(/^(jsx|ts)(.*)/i, (_, p, r) => p.toUpperCase() + r)}`;

const toRuleFile = (val = '', ext = 'ts', prefix = 'rule-') =>
  `${prefix}${toDashyCase(val)}.${ext}`;

// a more natural sort thtat factors in length
const naturalSort = (a: string, b: string, modifier?: (val: string) => number) => {
  let ia = 0;
  let ib = 0;
  a = toId(a.toLowerCase());
  b = toId(b.toLowerCase());
  while (ia < a.length && ib < b.length) {
    const ax = a.charCodeAt(ia) + (modifier ? modifier(a) : 0);
    const bx = b.charCodeAt(ib) + (modifier ? modifier(b) : 0);
    if (ax !== bx) { return ax - bx; }
    ++ia;
    ++ib;
  }
  return ia < a.length ? 1 : ib < b.length ? -1 : 0;
};


/**
 * Makefile test builder template
 * @param  {string[]} files
 */
const buildMakefileTests = (files: string[]) => {
  let makefile = '';
  let makeTest = `
.ONESHELL:
.PHONY: test
test: ## runs all tests for all rules
${TB}@$(MAKE) MSG="test" _init${NL}`;
  for (const rule of files.map(v => path.basename(v).replace('.ts', '')).sort(naturalSort)) {
    const mkRule = rule.replaceAll('-', '_');
    // a verbose eyesore, but the best method to exit properly
    const onErr = ` || { $(MAKE) MSG="target test_${mkRule} failed..." _erro; exit 1; }`;
    makefile += `
.PHONY: test_${mkRule}
test_${mkRule}: # runs test for ${rule}
${TB}@$(MAKE) LEN="0" MSG="test_${mkRule}" _init
${TB}@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/${PATH_TESTED_DIR}/${rule}.test.ts${onErr}
${TB}@$(MAKE) LEN="0" MSG="test_${mkRule}" _done${nl(2)}`;
    makeTest += `${TB}@$(MAKE) test_${mkRule}${onErr}${NL}`;
  }
  makeTest += `${TB}@$(MAKE) MSG="test" _done`;
  return [makefile, makeTest];
};


/**
 * parses out rule-<id>.ts header meta annotations
 * @param  {string} ruleFileTxt - of file
 * @return {ParsedData}
 */
const ruleAnnotationParse = (ruleFileTxt: string): ParsedData => {
  const result: ParsedData = {
    tbit: '',
    note: '',
    docs: '',
    targ: '',
    alias: '',
    alt: '',
  };
  const block = ruleFileTxt.match(/\/\*[\s\S]*?\*\//g)?.[0];
  if (!block) {
    return result;
  }
  const regex = /@(alt|alias|tbit|targ|note|docs):?\s*([\s\S]*?)(?=@\w+:?|\*\*\*|$)/g;
  let match;
  while ((match = regex.exec(block)) !== null) {
    const [_, key, value] = match;
    const mval = value?.trim();
    if (!mval) { throw new Error(`match value missing: ${key}`); }
    result[key as keyof ParsedData] = mval;
  }
  result.tbit = result.tbit.trim().length ? ` - ${result.tbit}`.trimEnd() : '';
  result.note = result.note.trim();

  // fix line breaks
  for (const k of ['tbit', 'note'] as const) {
    result[k] = result[k].split(/(```[\s\S]*?```)/g)
      .map(v => (v.startsWith('```') ? v : v.replace(/\s{2,}/g, ' ')))
      .join(NL);
  }

  result.alias = result.alias.trim();
  result.alt = result.alt.trim();
  const docImport = result.docs.trim().split(NL).length === 1
    && (/\[(.*?)\]/).exec(result.docs.trim());

  if (docImport && docImport[1]) {
    const head = '### AST Spec Signature (typescript-eslint)';
    result.docs = docImport[1].split(',')
      .map(v => {
        const doc = fs.readFileSync(path.join(PATH_TESTED, toRuleFile(v.trim()))).toString();
        return [nl(2),
          head.replace('A', `${v} - A`),
          ruleFileParser(doc).docs.replace(head, '')];
      })
      .flat()
      .join(NL);
  }
  return result;
};


/**
 * parses/col/builds out rule data
 * @param  {string} text - of file
 * @return {ParsedData}
 */
const ruleFileParser = (ruleFileTxt: string) => {
  const result = {
    id: '',
    max: 1,
    targets: Array.from(ruleFileTxt
      .matchAll(/(\w+)\s*\(node\)/g))
      .map(v => v[1]?.trim()).filter(Boolean) as string[],
    ...ruleAnnotationParse(ruleFileTxt),
  };
  const idMatch = ruleFileTxt.match(/id:\s*['"]([^'"]+)['"]/);
  if (!idMatch?.[1]) {
    console.log(ansi.red('id missing: ' + result.targets.join(', ')));
    throw new Error('id missing');
  }
  result.id = idMatch[1];
  const maxMatch = ruleFileTxt.match(/max:\s*(\d+)/);
  if (maxMatch?.[1]) {
    result.max = parseInt(maxMatch[1], 10);
  }
  return result;
};


/**
 * Logic for picking code examples to use in docs based on tests
 * @param  {Struc} data
 * @param  {number} num = 4 - of tests
 */
const pickCodeForDocs = (data: Struc, num = 4) => {
  const fpath = data.path.replace('.ts', '.test.ts');
  const txt = fs.readFileSync(fpath).toString();
  const invalidMatch = txt.match(/invalid:\s*\[([\s\S]*?)\],\s*\}\);/);
  let match = invalidMatch?.[1];
  if (!match) {
    log.ectx(invalidMatch);
    throw new Error(`Bad/Test Regex Read: ${fpath}`);
  }

  match = match.trim();
  match = ([ ['MID_DEFAULT', MID_DEFAULT],
    ['MID_INLINE_HARD', MID_INLINE_HARD],
    ['MID_INLINE_SOFT', MID_INLINE_SOFT],
    ['MID_MIS_CONFIG', MID_MIS_CONFIG] ] as const).reduce((acc, val) => {
    return acc.replaceAll(val[0], `"${val[1]}"`);
  }, match) as string;

  // "docN" name to force specific doc examples
  const dirtySort = (dirt: DirtyData) => JSON.stringify(dirt.options).length
    - ((dirt?.name && (/doc\d+/).test(dirt.name))
      ? (1000 / parseInt(dirt.name.replace('doc', '')))
      : 0);

  const dirtyFmt = (rule: string, code: string) => [toJsCmt(`eslint ${META.name_short}/${data.id}: ["warn", ${rule}]`),
    cleanCode(code)].join(NL);

  try {
    const {
      pass,
      fail,
    } = (eval(`[${match}]`) as unknown as DirtyData[])
      .sort((a, b) => dirtySort(a) - dirtySort(b))
      .reduce((acc, item) => {
        const rule = `${JSON.stringify(item.options)}`;
        if (acc.pass[rule] || Object.keys(acc.pass).length > num) {
          return acc;
        }
        acc.pass[rule] = dirtyFmt(rule, item.output);
        acc.fail[rule] = dirtyFmt(rule, item.code);
        return acc;
      }, {pass: {} as Record<string, string>, fail: {} as Record<string, string>});

    return {
      pass: Object.values(pass).join(nl(2)).trim(),
      fail: Object.values(fail).join(nl(2)).trim(),
    };
  } catch (err) {
    log.ectx(match);
    throw new Error([`[DirtyDataEval][${fpath}] `,
      (((err instanceof Error) ? err.message : null) ?? 'unknown error')].join(''));
  }
};


/**
 * cleanCode -> removes leading pad
 */
const cleanCode = (val = '') => {
  val = val.trim();
  const lines = val.trim().split(NL);
  const idx = lines.length > 1 ? 1 : 0;
  const trim = Math.max(0, (lines[idx]?.length ?? 0) - (lines[idx]?.trim().length ?? 0) - 2);
  if (!trim) { return lines.join(NL); }
  const out: string[] = [];
  for (const item of lines) {
    out.push(item.replace(''.padEnd(trim, ' '), ''));
  }
  return out.join(NL);
};

/**
 * create/formats md links
 * @param  {string} val = '' - text value
 * @param  {bool} makeBracket = false - to braket or not
 * @param  {string} dpath = './docs/' - dir path
 */
const toMdLinkList = (val = '', makeBracket = false, dpath = './docs/') => {
  val = val.trim();
  if (!val) { return val; }
  val = makeBracket ? `[${val}]` : val;
  if (!val.includes('[')) {
    console.error(`Bad Format: ${val}`);
    throw new Error('fix');
  }
  return (/\[(.*?)\]/).exec(val)?.[1]?.split(',')
    .map(toPascyCase)
    .map(toDashyCase)
    .map(v => `[\`/${v}\`](${dpath}${v}.md)`).join(', ') ?? val;
};

/**
 * Finial rule doc template builder/replacer
 * @param  {Data} data
 * @param  {string}} code
 * @param  {bool} untested
 */
const toRuleDoc = (data: Data, code: {pass: string; fail: string}, untested = false) => {
  let tmpl = DOC_TMPL.toString();
  tmpl = tmpl.replaceAll('{{untested}}', untested ? '> **⭕ UNTESTED**\n\n' : '');
  tmpl = tmpl.replaceAll('{{id}}', data.id);

  tmpl = tmpl.replaceAll('{{desc}}', [data.targets.length > 1 ? '' : (/^[aeiou]/i).test(data.id) ? 'an' : 'a',
    data.targets.map(v => `\`${v}\``)
      .join(data.targets.length < 3 ? ' and ' : ', ')
      .replace(/,(?=[^,]*$)/, ' and')].filter(Boolean).join(' '));

  tmpl = tmpl.replaceAll('{{note}}', !data.note
    ? ''
    : data.note.includes('```')
      ? data.note
      : `Note, ${data.note.trim()}.`.replace(/\.+$/, '.'));
  tmpl = tmpl.replaceAll('{{max}}', String(data.max));
  tmpl = tmpl.replaceAll('{{pass}}', code.pass);
  tmpl = tmpl.replaceAll('{{fail}}', code.fail);
  tmpl = tmpl.replaceAll('{{targets}}', data.targets.join(NL));
  tmpl = tmpl.replaceAll('{{docs}}', data.docs);
  tmpl = tmpl.replaceAll('{{alt}}', data.alt
    ? `${NL}> alts: ${toMdLinkList(data.alt)}${NL}`
    : '');
  tmpl = tmpl.replaceAll('{{alias}}', data.alias
    ? `${NL}> alias: ${toMdLinkList(data.alias)}${NL}`
    : '');

  const bsrc = `src/${untested ? 'untested/' : 'tested/'}rule-${data.id}.ts`;
  return `<!-- AUTO GENERATED via ${bsrc} -->` + tmpl;
};


/**
 * a somewhat silly round-about-way of doing this, but easer than rewriting core
 * @param  {string} input
 * @return {string}
 * @example - converts alias into the following format
  + /array-expression
    + **alias**: /array
  + /for _(targets children)_
    + /for-statement
    + /for-in-statement
    + /for-of-statement
 */
const organizeAliases = (input: string): string => {
  const lines = input.split(NL);
  const relMap = new Map<string, string[]>();
  const lineMap = new Map<string, string>();
  const aliasMap = new Set<string>();
  const convenienceMap = new Set<string>();
  const getRules = (line: string) =>
    Array.from(line.matchAll(/\[`\/?([\w-]+)`\]/g)).map(v => v[1]);
  const getRule = (line: string) => getRules(line)[0];

  // first pass -> get dem alias
  for (const line of lines) {
    const ruleName = getRule(line);
    if (!ruleName) { continue; }
    for (const item of (line.includes('alias for') ? getRules(line).slice(1) : [])) {
      if (!item) { continue; }
      relMap.set(item, (relMap.get(item) ?? []).concat(ruleName));
      aliasMap.add(ruleName);
    }

    // this op is reverse of alias
    const isConvenience = line.includes('- convenience/rule');
    for (const item of (isConvenience ? getRules(line).slice(1) : [])) {
      if (!item) { continue; }
      relMap.set(ruleName, (relMap.get(ruleName) ?? []).concat(item));
      convenienceMap.add(item);
    }
    // modify line here since we dont keep context of rel of convienice
    lineMap.set(line, isConvenience
      ? `${line.split('- convenience/rule')[0]} _(targets children)_`
      : line);
  }

  // second pass -> build output
  const result: string[] = [];
  for (const line of lines) {
    const ruleName = getRule(line);
    if (!ruleName) {
      result.push(line);
      continue;
    }
    // skip (children)
    if (aliasMap.has(ruleName) || convenienceMap.has(ruleName)) { continue; }
    result.push(lineMap.get(line) ?? line);
    // create children of targets
    for (const child of relMap.get(ruleName) ?? []) {
      result.push(['  + ',
        aliasMap.has(child) ? '**alias**: ' : '',
        toMdLinkList(child, true)].join(''));
    }
  }
  return result.join(NL);
};


/**
 * toSliceWrite - helper to insert/slice text at specific locations
 * @param  {string} fpath - file path
 * @param  {string | string[]} at - location
 */
const toSliceWrite = (fpath: string, at: string) => (toAdd: string | string[]) => {
  const txt = fs.readFileSync(fpath).toString();
  const parts = !txt.includes(at)
    ? null
    : [txt.slice(0, txt.indexOf(at)),
      txt.slice(txt.lastIndexOf(at) + at.length),
      at] as const;
  if (!parts) {
    console.log(ansi.red(`SKIP: ${fpath} -> missing splitKey -> ${at}`));
    return null;
  }
  const insert = [parts[2],
    (Array.isArray(toAdd) ? toAdd : [toAdd]).map(v => v.trimEnd()),
    parts[2]].flat().join(NL);
  const res = parts[0] + insert + parts[1];
  !IS_DRY && fs.writeFileSync(fpath, res);
  return res;
};


/**
 * primary doc data/logic/controlar
 */
const createDoc = () => {
  let _all = DOC_TOC_TMPL;
  let _okImp = ''; // index - tested imports
  let _noImp = ''; // index - untested imports
  let _okRul = ''; // index - rule tested
  let _noRul = ''; // index - rule untested
  const toc = fromEntries((['ok', 'no'] as const).map(key => [key,
    {
      def: `${NL}### ▎ General${NL}`,
      ts: `${NL}### ▎ TypeScript${NL}`,
      jsx: `${NL}### ▎ JSX${NL}`,
    }]));
  // regex replacer to fix/replace md rule links
  const mdRuleLinkReplacer = TESTED_RULES.concat(UNTESTED_RULES).map(file => {
    const bpath = path.basename(file);
    const cid = toId(bpath);
    const prefix = '';
    const repl = `[\`${prefix}${cid}\`](./${bpath})`;
    return [ [new RegExp(`\`${cid}\`(?!\\])`, 'gi'), repl],
      [new RegExp(`\`${toJsConstCase(cid, '')}\`(?!\\])`, 'gi'), repl] ] as const;
  }).flat();

  return {
    get all() { return _all ?? ''; },
    set all(val: string) { _all = val; },
    get okRul() { return _okRul; },
    set okRul(val: string) { _okRul = val; },
    get okImp() { return _okImp; },
    set okImp(val: string) { _okImp = val; },
    get noRul() { return _noRul; },
    set noRul(val: string) { _noRul = val; },
    get noImp() { return _noImp; },
    set noImp(val: string) { _noImp = val; },
    toc: {
      build: (isTested: boolean) => {
        const tkey = isTested ? 'ok' : 'no';
        return (toc[tkey].def + toc[tkey].jsx + toc[tkey].ts)
          .replaceAll('[`/', '[`/' + (isTested ? '' : '_'));
      },
      update: (id: string, val: string, isTested: boolean) => {
        const key = id.startsWith('ts-') ? 'ts' : id.startsWith('jsx') ? 'jsx' : 'def';
        toc[isTested ? 'ok' : 'no'][key] += val;
        return toc;
      },
    },
    write: {
      readme: {
        untested: toSliceWrite(PATH_README, toHtmlCmt(`${KEY_AG}:UNTESTED`)),
        tested: toSliceWrite(PATH_README, toHtmlCmt(`${KEY_AG}:TESTED`)),
        json: toSliceWrite(PATH_README, toHtmlCmt(`${KEY_AG}:JSON`)),
        // snag & write the dets
        details: (doc: string) => {
          const tag = 'details';
          const open = `<${tag}>`;
          const close = `</${tag}>`;
          const startIndex = doc.indexOf(open) + (tag.length + 2);
          toSliceWrite(PATH_README, toHtmlCmt(`${KEY_AG}:DETAILS`))([open,
            doc.slice(startIndex, doc.indexOf(close, startIndex)),
            close].join(NL));
        },
      },
      make: {
        test: toSliceWrite(PATH_MAKE, `# ${KEY_AG}:TEST`),
      },
      index: {
        importTested: toSliceWrite(PATH_INDEX, toJsCmt(`${KEY_AG}:IMPORT:TESTED`)),
        importUntested: toSliceWrite(PATH_INDEX, toJsCmt(`${KEY_AG}:IMPORT:UNTESTED`)),
        ruleTested: toSliceWrite(PATH_INDEX, toJsCmt(`${KEY_AG}:RULE:TESTED`)),
        ruleUntested: toSliceWrite(PATH_INDEX, toJsCmt(`${KEY_AG}:RULE:UNTESTED`)),
      },
    },

    create: (id: string): Struc => ({
      id,
      docs: '',
      path: '',
      tested: true,
      targets: [],
      pass: {},
      fail: {},
    }),

    ruleLinker: (data: Data) => {
      const out: Data = Object.assign({}, data);
      for (const [match, repl] of mdRuleLinkReplacer) {
        out.tbit = out.tbit.replaceAll(match, repl.replace('./', './docs/'));
        out.note = out.note.replaceAll(match, repl);
        out.docs = out.docs.replaceAll(match, repl);
      }
      return out;
    },
  } as const;
};


/**
 * makefile/index/doc maker
 */
const regen = () => {
  const doc = createDoc();
  const data: Record<string, Struc> = {};

  // we make'it first
  log.init('makefile');
  !IS_DRY && doc.write.make.test(buildMakefileTests(TESTED_RULES));
  log.init('rule parse');

  // add/fmt tested rules
  for (const file of TESTED_RULES.sort(naturalSort)) {
    const id = toId(file);
    data[id] = data[id] ?? doc.create(id);
    data[id].path = file;

    const codeExamples = pickCodeForDocs(data[id]);

    let parsed = ruleFileParser(fs.readFileSync(file).toString());
    for (const scope of parsed.targets) {
      const prv = doc.all;
      doc.all = doc.all.replace(new RegExp(`■?\\s+${scope}`, 'g'), ` ■ ${scope}`);
      doc.all === prv && console.log(ansi.red(`no-scope-found/failed: ${scope}`));
    }
    parsed = doc.ruleLinker(parsed);
    data[id].targets = parsed.targets;
    data[id].docs = toRuleDoc(parsed, codeExamples);

    const mdLink = toMdLinkList(id, true);
    const ruleConst = toJsConstCase(id);

    // alias process
    if (parsed.alias) {
      const alias = parsed.alias.replace(/\[|\]/g, '').trim();
      const aliasExport = toDashyCase(alias);
      if (!INDEX.includes(`'${aliasExport}'`)) {
        throw new Error(`Not exported from index: ${aliasExport}`);
      }
      console.log(ansi.blue(' + alias: ') + ansi.gray(aliasExport));
      // clone to avoid shoting our foot off
      data[aliasExport] = JSON.parse(JSON.stringify(data[id]));
      if (!data[aliasExport]) { throw new Error(`bad aliasExport: ${aliasExport}`); }
      const aid = alias.replace('rule-', '');
      data[aliasExport].id = aliasExport;
      const aliasMd = toMdLinkList(aliasExport, true);
      const dataAlias = doc.ruleLinker(Object.assign({}, parsed, {
        id: aid,
        alias: `[${parsed.id}]`,
        tbit: 'alias of ' + `\`${id}\``,
      }));
      data[id].targets = dataAlias.targets;
      data[aliasExport].docs = toRuleDoc(
        dataAlias,
        codeExamples,
      );

      // @todo -> streamline this logic so theres no need for organizeAliases
      doc.toc.update(aid, `+ ${aliasMd} alias for ${mdLink}\n`, true);
      doc.okRul += `    '${aliasExport}': ${ruleConst},\n`;
      doc.all = doc.all.replace(`](#${aliasExport})`, `](#${aliasExport}) _*_`);
    }

    // set after alias since typically shorter like 'array'
    doc.toc.update(id, `+ ${mdLink}${parsed.tbit}\n`, true);
    doc.okImp += `import ${ruleConst} from './${PATH_TESTED_DIR}/rule-${id}';\n`;
    doc.okRul += `    '${id}': ${ruleConst},\n`;
    doc.all = doc.all.replace(`](#${parsed.id})`, `](#${parsed.id}) _*_`);
  }

  // add/fmt untested rules
  for (const file of UNTESTED_RULES.sort(naturalSort)) {
    const parsed = ruleFileParser(fs.readFileSync(file).toString());
    const id = toId(file);
    data[id] = data[id] ?? doc.create(id);
    data[id].tested = false;
    data[id].docs = toRuleDoc(parsed, {pass: '// UNTESTED', fail: '// UNTESTED'}, true);
    const mdLink = toMdLinkList(parsed.id, true);
    data[id].targets = parsed.targets;
    doc.toc.update(id, `+ ${mdLink}\n`, false);
    const ruleConst = toJsConstCase(id);
    doc.noImp += `import ${ruleConst} from './${PATH_UNTESTED_DIR}/rule-${id}';\n`;
    doc.noRul += `    '_${id}': ${ruleConst},\n`;
  }

  // a roundabout formating fix and convert: ExportDefaultDeclaration -> export-default-declaration
  doc.all = doc.all.replace(/\s+■\s+/g, ' ■ ');
  doc.all = Object.values(data).reduce((acc, item) => {
    return item.targets.length === 1
      ? acc.replaceAll(` ${item.targets[0]}`, ` ${item.id}`)
      : acc;
  }, doc.all);

  log.init('doc writer');

  // write out fixed details hierarchy reference
  doc.write.readme.details(doc.all);

  // clean out for the new gen
  IS_DRY && console.log(ansi.red(`   - trash: ${PATH_OUT}`));
  !IS_DRY && !fs.existsSync(PATH_OUT) && fs.mkdirSync(PATH_OUT);
  !IS_DRY && fs.rmSync(PATH_OUT, {recursive: true, force: true});
  !IS_DRY && fs.mkdirSync(PATH_OUT);


  // build/write out readme toc
  doc.write.readme.tested(organizeAliases(doc.toc.build(true))
    // fixs the stragglers -> links used in desc and such
    .replaceAll(/\[`([^/])/g, '[`/$1'));
  doc.write.readme.untested(doc.toc.build(false));

  // build rule json for readme
  type JGroup = [string[], string[], string[]];
  // if i were president, my first EO would mandate all ESLint rules be listed
  // in an assessable copy/pasteable code block
  doc.write.readme.json(['```json\n{',
    toEntries(data)
      .reduce((acc, [id, val]) => {
        const key = `  "${META.name_short}/${val.tested ? '' : '_'}${id}":`;
        const group = id.startsWith('jsx') ? 1 : id.startsWith('ts') ? 2 : 0;
        acc[val.tested ? 0 : 1][group].push(key.padEnd(56, ' ') + '[1, {"max": 1}]');
        return acc;
      }, [ [ [], [], [] ], [ [], [], [] ] ] as [JGroup, JGroup])
      .map(group => group.map(sub => sub.sort(naturalSort).concat(NL).join(',\n')).join(''))
      .join(NL)
      // remove last comma for valid json
      .trimEnd().replace(/,$/, ''),
    '}\n```\n'].join(NL));

  // write out index targets
  doc.write.index.importTested(doc.okImp);
  doc.write.index.importUntested(doc.noImp);
  doc.write.index.ruleTested(doc.okRul);
  doc.write.index.ruleUntested(doc.noRul);

  // write out <id>.md + build all.md
  for (const item of toEntries(data).sort((a, b) => naturalSort(a[0], b[0])).map(v => v[1])) {
    const dpath = path.join(PATH_OUT, `${item.id}.md`);
    IS_DRY && console.log(ansi.cyan(` + write: ${ansi.gray(dpath)}`));
    doc.all += (item.docs + nl(2));
    !IS_DRY && fs.writeFileSync(dpath, item.docs.trim());
  }

  // wirte out all.md
  const allPath = path.join(PATH_OUT, 'all.md');
  IS_DRY && console.log(ansi.cyan(`   + write: ${ansi.gray(allPath)}`));
  !IS_DRY && fs.writeFileSync(allPath, doc.all.trim());

  // pretty log res
  console.log(ansi.cyan.bold([NL.padEnd(COL, '+'),
    '++ RULES UPDATED/GENERATED/DOCUMENTED',
    NL.padStart(COL, '+')].join(NL)));
  console.log(ansi.gray(['all'].concat(Object.keys(data)).reduce((acc, key, index) => {
    const idx = Math.floor(index / 5);
    acc[idx] = (acc[idx] ?? '') + key.padStart(38, ' ');
    return acc;
  }, [] as string[]).join(NL)));

  log.done('doc writer');

  return data;
};


// double check i didn't forget to anything
const theDoubleCheck = () => {
  for (const rule of TESTED_RULES) {
    const test = rule.replace('.ts', '.test.ts');
    if (!fs.existsSync(test)) {
      console.error(`missing test: ${test}`);
      throw new Error('doubleCheck::fix');
    }
    if (!INDEX.includes(`from './${PATH_TESTED_DIR}/${path.basename(rule).replace('.ts', '')}'`)) {
      console.error(`missing index import/export: ${path.basename(rule)}`);
      throw new Error('doubleCheck::fix');
    }
    // ensure -> createNewRule({id: 'binary', ...}),
    const rid = path.basename(rule).replace('rule-', '').replace('.ts', '');
    if (!fs.readFileSync(rule).toString().includes(`id: '${rid}'`)) {
      console.error(`bad createNewRule id: ${path.basename(rule)} -> should be: ${rid}`);
      throw new Error('doubleCheck::fix');
    }
    // ensure export
    const exp = toJsConstCase(path.basename(rule).replace('rule-', '').replace('.ts', ''));
    if (!fs.readFileSync(rule).toString().includes(`const ${exp}`)) {
      console.error(`bad export const: ${path.basename(rule)} -> should be: ${exp}`);
      throw new Error('doubleCheck::fix');
    }
  }
};


/**
 * init
 */
const init = (): void => {
  try {
    log.init('theDoubleCheck');
    theDoubleCheck();
    log.init('regen', true, true);
    const data = regen();
    !IS_DRY && fs.writeFileSync(path.join(PATH_DIR, 'debug.json'), JSON.stringify(data, null, 2));
    log.done('regen');
    process.exitCode = 0;
  } catch (error) {
    log.ectx(error);
    console.error(ansi.bold.red('[ERRO] _make_.ts failed due to above error'));
    process.exitCode = 1;
  }
};
init();
