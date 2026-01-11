/**                                                                       @about
@file: rule.ts
@desc: primary rule logic
@note:
  - IS_DEBUG elements removed on build
***                                                                           */
import {
  ESLintUtils,
} from '@typescript-eslint/utils';
import {
  pretty,
  META,
} from './_utils_';
import type {
  TSESTree,
} from '@typescript-eslint/types';
import type {
  TSESLint,
} from '@typescript-eslint/utils';


export const MID_DEFAULT = 'tooManyEmptyLines' as const;
export const MID_INLINE_HARD = 'tooManyEmptyLinesInlineHard' as const;
export const MID_INLINE_SOFT = 'tooManyEmptyLinesInlineSoft' as const;
export const MID_MIS_CONFIG = 'tooManyEmptyLinesMisconf' as const;

type MidDefault = typeof MID_DEFAULT;
type MidInlineHard = typeof MID_INLINE_HARD;
type MidInlineSoft = typeof MID_INLINE_SOFT;
type MidMisConfig = typeof MID_MIS_CONFIG;
type MidKeys = MidDefault | MidInlineHard | MidInlineSoft | MidMisConfig;
type RuleContext = TSESLint.RuleContext<MidKeys, [Options]>;

const MID_REPORTERS: Record<MidKeys, string> = {
  [MID_DEFAULT]: 'contains {{count}} empty lines, the maximum is {{max}}',
  [MID_INLINE_SOFT]: 'contains {{count}} empty lines, the maximum is {{max}}',
  [MID_INLINE_HARD]: 'contains {{count}} lines, the maximum is 0 when inline',
  [MID_MIS_CONFIG]: '{{msg}}',
};

type EmptyLineViolation = {
  startLine: number;
  endLine: number;
  consecutiveCount: number;
};
export type Options = {
  max: number
  whiteSpaceIsEmpty: boolean
  inline: boolean | string;
};


export const checkRule = (
  node: TSESTree.Node & { loc: TSESTree.SourceLocation },
  context: RuleContext,
  processedRanges: number[],
  options: { max: number; whiteSpaceIsEmpty: boolean; inline?: boolean | string; },
  overrideStart: null | number = null,
  overrideEnd: null | number = null,
) => {
  const startLine = overrideStart ?? node.loc!.start.line;
  const skipTrack = overrideEnd === -1;
  const endLine = skipTrack
    ? (node.loc!.end.line - 1)
    : overrideEnd ?? node.loc!.end.line;

  if (startLine === endLine) {
    return;
  }

  const report = context.report;
  const sourceCode = context.getSourceCode();
  const lines = sourceCode.getLines();

  // opts
  let max = options.max;
  const whiteSpaceIsEmpty = options.whiteSpaceIsEmpty;
  const inline = typeof options.inline === 'string'
    ? options.inline
    : options.inline ? ' ' : false;
  // prog vars
  const violations: EmptyLineViolation[] = [];
  let consecutiveEmptyLines = 0;
  let emptyLineStart = -1;

  if (0 > max && inline === false) {
    return report({
      node,
      loc: {
        start: { line: startLine, column: 0 },
        end: { line: endLine, column: 0 },
      },
      messageId: MID_MIS_CONFIG,
      data: {
        // eslint-disable-next-line @stylistic/max-len
        msg: `Max line count is must be above zero unless "inline" is enabled. Current value: "${max}"`,
      },
    });
  }

  const isInlineForce = 0 > max && inline !== false;
  let isProcessed = false;
  if (isInlineForce) {
    for (let i = startLine; i <= endLine; i++) {
      if (processedRanges.includes(i)) {
        isProcessed = true;
        continue;
      }
      processedRanges.push(i);
    }
    IS_DEBUG && console.log(pretty().bold.yellow(`##### [INLINE FORCE]`));
    max = 0;

    violations.push({
      startLine: startLine,
      endLine: endLine,
      consecutiveCount: (endLine - startLine),
    });
  }
  if (isProcessed) {
    return;
  }

  for (let i = startLine; i <= endLine; i++) {
    IS_DEBUG && !isInlineForce && console.log(
      pretty().gray(`${i}`.padStart(3, ' ')),
      lines[i - 1],
    );
    // check if already processed range (keep same logic even if inline for constancy)
    if (!skipTrack) {
      if (processedRanges.includes(i)) { continue; }
      processedRanges.push(i);
    }
    if (isInlineForce) { continue; }

    const line = lines[i - 1];
    if ((whiteSpaceIsEmpty || !line?.length) && !line?.trim().length) {
      emptyLineStart = consecutiveEmptyLines === 0 ? i : emptyLineStart;
      consecutiveEmptyLines++;
      continue;
    }

    if (consecutiveEmptyLines > max) {
      IS_DEBUG && console.log(pretty().red([
        `x` + `${consecutiveEmptyLines}`.padStart(2, 'x'),
        lines[i - 1],
      ].join(' ')));

      violations.push({
        startLine: emptyLineStart,
        endLine: i - 1,
        consecutiveCount: consecutiveEmptyLines,
      });
    }
    consecutiveEmptyLines = 0;
    emptyLineStart = -1;
  }

  // push last violation if any 
  consecutiveEmptyLines > max && violations.push({
    startLine: emptyLineStart,
    endLine: endLine,
    consecutiveCount: consecutiveEmptyLines,
  });

  // keep max + 1 empty lines
  const linesToKeep = max + 1;
  // report: the naughty biits
  for (const violation of violations) {
    if (!violation.consecutiveCount) {
      // a never say never-ever error
      // eslint-disable-next-line @stylistic/max-len
      console.error(`${META.name} (v${META.version}): an error message that you should never-ever see. id=consecutiveCount\nPlease Report: ${META.bugs}`);
      continue;
    }

    const location = {
      start: {
        line: (violation.startLine + linesToKeep - 1),
        column: 0,
      },
      end: {
        // ensure we stay in range
        line: Math.min(endLine, violation.startLine + violation.consecutiveCount),
        column: 0,
      },
    };

    // @QUESTION -> is there a better way to handle/do this logic
    if (isInlineForce) {
      const lineToRemove = violation.startLine + linesToKeep - 1;
      const previousLineText = lines[lineToRemove - 1];
      const endIdx = (violation.startLine + violation.consecutiveCount) - 1;
      const endLine = lines[endIdx];

      location.start.line = lineToRemove;
      location.start.column = previousLineText?.length ?? 0;
      location.end.line = (violation.startLine) + (violation.consecutiveCount);
      location.end.column = endLine?.length ?? 0;
    }

    // if inline, but not force, we take indentation into account
    if (!isInlineForce && inline !== false) {
      const lineToRemove = violation.startLine + linesToKeep - 1;
      const previousLineTrimmedLength =  lines[lineToRemove - 2]?.trimEnd()?.length ?? 0;
      const endLine = lines[(violation.startLine + violation.consecutiveCount) - 1];
      // @TODO -> replace this regex with a better solution
      const indentation = endLine?.match(/^\s*/)?.[0] ?? '';

      location.start.line = lineToRemove - 1;
      location.start.column = previousLineTrimmedLength;
      location.end.line = violation.startLine + violation.consecutiveCount;
      location.end.column = previousLineTrimmedLength ? indentation.length : 0;
    }


    report({
      node,
      loc: location,
      messageId: isInlineForce
        ? MID_INLINE_HARD
        : inline !== false
          ? MID_INLINE_SOFT
          : MID_DEFAULT,
      data: {
        count: isInlineForce
          ? Math.max(1, violation.consecutiveCount - 1)
          : violation.consecutiveCount,
        max: isInlineForce ? 0 : options.max,
        startLine: violation.startLine,
      },
      fix(fixer) {
        // console.log(inline)
        const car = sourceCode.getIndexFromLoc(location.start);
        const cdr = sourceCode.getIndexFromLoc(location.end);
        IS_DEBUG && console.log([
          '[SRC]' + pretty().gray(''.padEnd((process.stdout.columns ?? 80) - 5, '*')),
          pretty().gray(sourceCode.text),
          pretty().gray(''.padEnd((process.stdout.columns ?? 80), '*')),
        ].join('\n'));
        IS_DEBUG && console.log(pretty().bold.blue(`[IDX]`) + ` ${car} ~ ${cdr}`);

        if (isInlineForce) {
          const replacer = sourceCode.text.slice(car, cdr).replace(/\s+/g, inline);
          IS_DEBUG && console.log([
            pretty().bold.cyan(`[FNK]::replaceTextRange:FORCE`),
            `${replacer}\n\n`,
          ].join('\n'));
          return fixer.replaceTextRange(
            [car, cdr],
            replacer,
          );
        }

        if (inline !== false) {
          IS_DEBUG && console.log(pretty().bold.cyan(`[FNK]::replaceTextRange`));
          return fixer.replaceTextRange(
            [car, cdr],
            location.start.column ? inline : '',
          );
        }

        IS_DEBUG && console.log(pretty().bold.cyan(`[FNK]::removeRange`));
        return fixer.removeRange([car, cdr]);
      },
    });
  }
};


type CreateRule = (
  context: Readonly<RuleContext>,
  optionsWithDefault: Readonly<[Options]>)=> TSESLint.RuleListener;

const createRule = ESLintUtils.RuleCreator(name =>
  `${META.home}/blob/master/${META.docs}/${name}.md`);

export const createNewRule = (opts: {
  id: string;
  options?: Partial<Options>;
}, create: CreateRule) => {
  const name = opts.id;
  const defaultOptions: [Options] = [{
    max: opts.options?.max ?? 3,
    whiteSpaceIsEmpty: opts.options?.whiteSpaceIsEmpty ?? false,
    inline: opts.options?.inline ?? false,
  }];

  return createRule<[Options], MidDefault>({
    create,
    name,
    defaultOptions,
    meta: {
      type: 'layout',
      docs: {

        description: [
          'Limits the number of consecutive empty newlines allowed within',
          (/^[aeiou]/i).test(opts.id) ? 'an' : 'a',
          opts.id,
        ].join(' '),
      },
      fixable: 'whitespace',
      messages: MID_REPORTERS,
      schema: [
        {
          type: 'object',
          properties: {
            max: {
              type: 'number',
              minimum: -1,
            },
            whiteSpaceIsEmpty: {
              type: 'boolean',
            },
            inline: {
              anyOf: [
                {
                  type: 'boolean',
                },
                {
                  type: 'string',
                },
              ],
            },
          },
          additionalProperties: false,
        },
      ],
    },
  });
};

