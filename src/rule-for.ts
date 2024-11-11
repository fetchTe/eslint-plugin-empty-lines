import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const forRule = createNewRule({
  name: `${PKG_NAME}-for` as const,
  id: 'for',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    ForStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    ForInStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    ForOfStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default forRule;

