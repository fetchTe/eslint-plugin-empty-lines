import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const programRule = createNewRule({
  name: `${PKG_NAME}-program` as const,
  id: 'program',
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();
  return {
    Program(node) {
      const start = node.loc.start.line;
      // to avoid out of range error
      const end = node.loc.end.line - 1;
      checkEmptyLines(node, sourceCode, context.report, processedRanges, opts, start, end);
    },
  };
});

export default programRule;

