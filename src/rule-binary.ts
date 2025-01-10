/**                                                                       @about
@tbit: typescript definition of BinaryExpression (maths, plus `&&`, `??`, `||`)
@note: implements the typescript definition of BinaryExpression and includes
       LogicalExpression: `&&`, `??`, `||`
@targ: BinaryExpression interface, LogicalExpression interface
@alt: [BinaryExpression, LogicalExpression]
@docs: [BinaryExpression, LogicalExpression]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleBinaryExpression = createNewRule({
  id: 'binary-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    BinaryExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
    ArrowFunctionExpression(node) {
      checkRule(node.body, context, processedRanges, opts);
    },
    // @implements: typescript def of BinaryExpression
    LogicalExpression(node) {
      (node.operator === '&&'
      || node.operator === '??'
      || node.operator === '||')
      && checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleBinaryExpression;
