import {
  PKG_NAME,
  checkEmptyLines,
  createNewRule,
  getDefaultOpts,
} from './_utils_';

const functionRule = createNewRule({
  name: `${PKG_NAME}-function-params` as const,
  id: 'function params',
  options: {max: 0},
}, (context, [options]) => {
  const sourceCode = context.getSourceCode();
  const opts = getDefaultOpts(options);
  const processedRanges = new Set<number>();

  return {
    FunctionDeclaration(node) {
      if (!node.params.length) { return; }
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), node.params.length);
      const start = node.loc.start.line;
      const end = node.body.type === 'BlockStatement'
        ? node.body.loc.start.line
        : node.params[node.params.length - 1].loc.end.line;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkEmptyLines(node, sourceCode, context.report, processedRanges, opts, start, end);
    },

    // a little extra logic is needed to handle start of expression
    FunctionExpression(node) {
      if (!node.params.length) { return; }
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), node.params.length);
      const start = node.parent.type === 'VariableDeclarator'
        ? node.parent.loc.start.line
        : node.loc.start.line;
      const end = node.body.type === 'BlockStatement'
        ? node.body.loc.start.line
        : node.params[node.params.length - 1].loc.end.line;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkEmptyLines(node, sourceCode, context.report, processedRanges, opts, start, end);
    },
    ArrowFunctionExpression(node) {
      if (!node.params.length) { return; }
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), node.params.length);
      const start = node.parent.type === 'VariableDeclarator'
        ? node.parent.loc.start.line
        : node.loc.start.line;
      const end = node.body.type === 'BlockStatement'
        ? node.body.loc.start.line
        : node.params[node.params.length - 1].loc.end.line;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkEmptyLines(node, sourceCode, context.report, processedRanges, opts, start, end);
    },
  };
});

export default functionRule;

