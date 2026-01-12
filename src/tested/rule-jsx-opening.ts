/**                                                                       @about
@tbit: convenience/rule - targets `jsx-opening-element` and `jsx-opening-fragment`
@note: convenience/rule - targets `jsx-opening-element` and `jsx-opening-fragment`
@targ: JSXOpeningElement, JSXOpeningFragment
@docs: [JSXOpeningElement, JSXOpeningFragment]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXOpeningElement = createNewRule({
  id: 'jsx-opening',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXOpeningElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    JSXOpeningFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXOpeningElement;
