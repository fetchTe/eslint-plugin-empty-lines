/**                                                                       @about
@tbit: convenience/rule - targets `jsx-closing-element` and `jsx-closing-fragment`
@note: convenience/rule - targets `jsx-closing-element` and `jsx-closing-fragment`
@targ: JSXClosingElement, JSXClosingFragment
@docs: [JSXClosingElement, JSXClosingFragment]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXClosingFragment = createNewRule({
  id: 'jsx-closing',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXClosingElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    JSXClosingFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXClosingFragment;
