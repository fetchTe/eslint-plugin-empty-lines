import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const importAssignmentRule = createNewRule({
  name: `${PKG_NAME}-import` as const,
  id: 'import',
  options: {max: 0},
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    // import {} from 'mod';
    ImportDeclaration(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
    // import('mod', { assert: { type: 'json' } });
    ImportExpression(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default importAssignmentRule;

