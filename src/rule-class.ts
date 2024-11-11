import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const classRule = createNewRule({
  name: `${PKG_NAME}-class` as const,
  id: 'class',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  // @NOTE -> alternative ClassBody
  return {
    ClassDeclaration(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    ClassExpression(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default classRule;

