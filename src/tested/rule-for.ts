/**                                                                       @about
@tbit: convenience/rule - targets `for-statement`,`for-in-statement`, and `for-of-statement`
@note: convenience/rule - targets `for-statement`,`for-in-statement`, and `for-of-statement`
@targ: ForStatement, ForOfStatement, ForInStatement
@docs: [ForStatement, ForOfStatement, ForInStatement]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleForStatement = createNewRule({
  id: 'for',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ForStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    ForInStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    ForOfStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleForStatement;
