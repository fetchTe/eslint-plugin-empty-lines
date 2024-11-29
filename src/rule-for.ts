/**                                                                       @about
@tbit: includes: `for`, `for...in`, and `for...of`
@note: includes: `for`, `for...in`, and `for...of`
@targ: ForStatement, ForOfStatement, ForInStatement
@docs: [ForStatement, ForOfStatement, ForInStatement]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleForStatement = createNewRule({
  id: 'for-statement',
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
