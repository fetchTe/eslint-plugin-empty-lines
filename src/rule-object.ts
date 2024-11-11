import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const objectRule = createNewRule({
  name: `${PKG_NAME}-object` as const,
  id: 'object',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    ObjectExpression(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default objectRule;

