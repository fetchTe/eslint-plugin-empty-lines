/**                                                                       @about
@targ: ImportDeclaration interface, ImportExpression interface
@tbit: convenience/rule - targets `ImportDeclaration` and `ImportExpression`
@note: convenience/rule - targets `ImportDeclaration` and `ImportExpression`
@docs: [ImportDeclaration, ImportExpression]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportDeclaration = createNewRule({
  id: 'import',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
    ImportExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportDeclaration;
