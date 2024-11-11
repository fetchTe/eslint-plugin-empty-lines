import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const whileRule = createNewRule({
  name: `${PKG_NAME}-while` as const,
  id: 'while',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    WhileStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    DoWhileStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default whileRule;

