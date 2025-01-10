/**                                                                       @about
@tbit: includes: [`for`](./docs/for-statement.md), [`for...in`](./docs/for-in-statement.md), and [`for...of`](./docs/for-of-statement.md)
@note: includes: [`for`](./for-statement.md), [`for...in`](./for-in-statement.md), and [`for...of`](./for-of-statement.md)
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
