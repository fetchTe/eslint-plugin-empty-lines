import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const arrayAssignmentRule = createNewRule({
  name: `${PKG_NAME}-array-assignment` as const,
  id: 'array-assignment',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    // const [a, b, c] = array;
    ArrayPattern(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default arrayAssignmentRule;

