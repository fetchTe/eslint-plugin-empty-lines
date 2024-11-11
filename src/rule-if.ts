import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const ifRule = createNewRule({
  name: `${PKG_NAME}-if` as const,
  id: 'if',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    IfStatement(node) {
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts);
    },
  };
});

export default ifRule;

