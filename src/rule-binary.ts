import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const binaryRule = createNewRule({
  name: `${PKG_NAME}-binary` as const,
  id: 'binary expression',
  options: {max: 0},
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    BinaryExpression(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    // @implements: typescript def of BinaryExpression
    LogicalExpression(node) {
      (node.operator === '&&'
      || node.operator === '??'
      || node.operator === '||')
      && checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default binaryRule;

