import {
  ESLintUtils,
} from '@typescript-eslint/utils';
import type {
  TSESTree,
} from '@typescript-eslint/types';
import type {
  TSESLint,
} from '@typescript-eslint/utils';

export const PKG_NAME = 'max-empty-lines-in' as const;
const MSG_ID = 'tooManyEmptyLines' as const;

type EmptyLineViolation = {
  startLine: number;
  endLine: number;
  consecutiveCount: number;
};
export type Options = {
  max?: number
  isWhiteSpaceEmpty?: boolean
};
type MessageIds = typeof MSG_ID;
type RuleContext = TSESLint.RuleContext<MessageIds, [Options]>;


export const checkEmptyLines = (
  node: TSESTree.Node & { loc: TSESTree.SourceLocation },
  sourceCode: RuleContext['sourceCode'],
  report: RuleContext['report'],
  processedRanges: Set<number>,
  options: { max: number; isWhiteSpaceEmpty: boolean },
  overrideStart: null | number = null,
  overrideEnd: null | number = null,
) => {
  const max = options.max;
  const isWhiteSpaceEmpty = options.isWhiteSpaceEmpty;
  const violations: EmptyLineViolation[] = [];
  const lines = sourceCode.getLines();
  const startLine = overrideStart ?? node.loc!.start.line;
  const endLine = overrideEnd ?? node.loc!.end.line;

  let consecutiveEmptyLines = 0;
  let emptyLineStart = -1;

  for (let i = startLine; i <= endLine; i++) {
    IS_DEBUG && i === startLine && console.log('\n\n');
    IS_DEBUG && console.log(' ', i, lines[i - 1]);
    // check if already processed range
    if (processedRanges.has(i)) { continue; }
    processedRanges.add(i);

    // lines are 1-based
    const line = lines[i - 1];
    if (line.trim() === '' && (isWhiteSpaceEmpty || !line.length)) {
      emptyLineStart = consecutiveEmptyLines === 0 ? i : emptyLineStart;
      consecutiveEmptyLines++;
      continue;
    }
    if (consecutiveEmptyLines > max) {
      IS_DEBUG && console.error(
        ''.padEnd(String(i).length + 2, 'x'),
        line.padEnd(80 - (String(i).length + 2), ' ') + `+${consecutiveEmptyLines}`,
      );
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

  // report: the naughty biits
  for (const violation of violations) {
    report({
      node,
      loc: {
        start: { line: violation.startLine, column: 0 },
        end: { line: violation.endLine, column: 0 },
      },
      messageId: MSG_ID,
      data: {
        count: violation.consecutiveCount,
        max: max,
        startLine: violation.startLine,
      },
      *fix(fixer) {
        // keep max + 1 empty lines
        const linesToKeep = max + 1;

        yield fixer.removeRange([
          // start
          sourceCode.getIndexFromLoc({
            line: (violation.startLine + linesToKeep - 1),
            column: 0,
          }),
          // end
          sourceCode.getIndexFromLoc({
            line: (violation.startLine + linesToKeep)
              + (violation.consecutiveCount - linesToKeep),
            column: 0,
          }),
        ]);
      },
    });
  }
};


export const getDefaultOpts = (opts?: Options) => {
  return {
    max: opts?.max ?? 1,
    isWhiteSpaceEmpty: opts?.isWhiteSpaceEmpty ?? true,
  };
};

type CreateRule = (
  context: Readonly<RuleContext>,
  optionsWithDefault: Readonly<[Options]>)=> TSESLint.RuleListener;

const createRule = ESLintUtils.RuleCreator(name =>
  `https://github.com/fetchTe/eslint-plugin-${name}/blob/main/README.md`);

export const createNewRule = <N extends string>(opts: {
  name: N;
  id: string;
  options?: Options;
}, create: CreateRule) => {
  return createRule<[Options], MessageIds>({
    create: create,
    name: opts.name,
    meta: {
      type: 'layout',
      docs: {
        description: 'Enforce a maximum number of empty lines in IfStatement bodies',
      },
      fixable: 'whitespace',
      schema: [
        {
          type: 'object',
          properties: {
            max: {
              type: 'number',
              minimum: 0,
            },
            isWhiteSpaceEmpty: {
              type: 'boolean',
            },
          },
          additionalProperties: false,
        },
      ],
      messages: {
        [MSG_ID]: opts.id + ' contains {{count}} empty lines, but the maximum is {{max}}',
      },
    },
    defaultOptions: [getDefaultOpts(opts.options)],
  });
};

