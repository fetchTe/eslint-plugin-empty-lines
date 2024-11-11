import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const objectAssignmentRule = createNewRule({
  name: `${PKG_NAME}-object-assignment` as const,
  id: 'object-assignment',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    // const {a, b, c} = obj;
    ObjectPattern(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default objectAssignmentRule;

