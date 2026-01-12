/**                                                                       @about
@tbit: designed to work work in tandem with the `function` rule
@note: designed to work work in tandem with the `function` rule
       implementation which targets the `BlockStatement`
@targ: FunctionDeclaration (Parameters), FunctionExpression (Parameters), ArrowFunctionExpression (Parameters)
@docs:
#### No AST Spec Signature

This is custom rule designed to work work in tandem with the `function` rule
implementation which targets the `BlockStatement`.

***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleFunctionParameters = createNewRule({
  id: 'function-parameters',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    FunctionDeclaration(node) {
      if (!node.params.length) { return; }
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), node.params.length);
      const start = node.loc.start.line;
      const end = node.body.type === 'BlockStatement'
        ? node.body.loc.start.line
        // should always be defined, but if not, default to start to skip
        : node.params[node.params.length - 1]?.loc?.end?.line ?? start;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkRule(node, context, processedRanges, opts, start, end);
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
        // should always be defined, but if not, default to start to skip
        : node.params[node.params.length - 1]?.loc?.end?.line ?? start;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkRule(node, context, processedRanges, opts, start, end);
    },
    ArrowFunctionExpression(node) {
      if (!node.params.length) { return; }
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), node.params.length);
      const start = node.parent.type === 'VariableDeclarator'
        ? node.parent.loc.start.line
        : node.loc.start.line;
      const end = node.body.type === 'BlockStatement'
        ? node.body.loc.start.line
        // should always be defined, but if not, default to start to skip
        : node.params[node.params.length - 1]?.loc?.end?.line ?? start;
      IS_DEBUG && console.log('[params]'.padEnd(50, '-'), start, end);
      start !== end
        && checkRule(node, context, processedRanges, opts, start, end);
    },
  };

});

export default ruleFunctionParameters;
