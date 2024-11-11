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
    ExportNamedDeclaration(node) {
      node.specifiers.length > 1
        && checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default importAssignmentRule;

