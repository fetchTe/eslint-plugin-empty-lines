/**                                                                       @about
@tbit: convenience/rule - targets`do-while-statement` and `while-statement`
@note: convenience/rule - targets`do-while-statement` and `while-statement`
@targ: DoWhileStatement, WhileStatement
@alt: [DoWhileStatement, WhileStatement]
@docs: [DoWhileStatement, WhileStatement]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleWhileStatement = createNewRule({
  id: 'while',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    DoWhileStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    WhileStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleWhileStatement;
