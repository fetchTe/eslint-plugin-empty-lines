/**                                                                       @about
@targ: DoWhileStatement, WhileStatement
@tbit: convenience/rule - targets`DoWhileStatement` and `WhileStatement`
@note: convenience/rule - targets`DoWhileStatement` and `WhileStatement`
@alt: [DoWhileStatement, WhileStatement]
@docs: [DoWhileStatement, WhileStatement]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleWhileStatement = createNewRule({
  id: 'while-statement',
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
