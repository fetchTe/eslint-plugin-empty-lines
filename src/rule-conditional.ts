import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const conditionalRule = createNewRule({
  name: `${PKG_NAME}-conditional` as const,
  id: 'conditional',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    ConditionalExpression(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default conditionalRule;

