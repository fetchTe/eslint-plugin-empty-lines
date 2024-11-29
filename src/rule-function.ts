/**                                                                       @about
@targ: ArrowFunctionExpression interface, FunctionDeclaration type, FunctionExpression interface
@tbit: targets the `BlockStatement` (body) of all functions
@note: targets the `BlockStatement` (body) of `FunctionDeclaration`,
      `FunctionExpression`, and `ArrowFunctionExpression` and can/should be used
       with both the `/function-parameters` and `/return` rules
@alt: [ArrowFunctionExpression, FunctionExpression, FunctionDeclaration]
@docs: [ArrowFunctionExpression, FunctionExpression, FunctionDeclaration]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleFunction = createNewRule({
  id: 'function',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  // we use the body with function cuz no one likes overzealous lintersss
  return {
    FunctionDeclaration(node) {
      node.body.type === 'BlockStatement'
        && checkRule(node.body, context, processedRanges, opts);
    },
    FunctionExpression(node) {
      node.body.type === 'BlockStatement'
        && checkRule(node.body, context, processedRanges, opts);
    },
    ArrowFunctionExpression(node) {
      node.body.type === 'BlockStatement'
        && checkRule(node.body, context, processedRanges, opts);
    },
  };
});

export default ruleFunction;

