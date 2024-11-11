import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const functionRule = createNewRule({
  name: `${PKG_NAME}-function` as const,
  id: 'function',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();

  // we use the body with function cuz no one likes overzealous lintersssss
  return {
    FunctionDeclaration(node) {
      node.body.type === 'BlockStatement'
        && checkEmptyLines(node.body, sourceCode, context.report, processedRanges, opts);
    },
    FunctionExpression(node) {
      node.body.type === 'BlockStatement'
        && checkEmptyLines(node.body, sourceCode, context.report, processedRanges, opts);
    },
    ArrowFunctionExpression(node) {
      node.body.type === 'BlockStatement'
        && checkEmptyLines(node.body, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default functionRule;

