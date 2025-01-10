/**                                                                       @about
@tbit: convenience/rule - targets `JSXOpeningElement` and `JSXOpeningFragment`
@note: convenience/rule - targets `JSXOpeningElement` and `JSXOpeningFragment`
@targ: JSXOpeningElement, JSXOpeningFragment
@docs: [JSXOpeningElement, JSXOpeningFragment]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXOpeningElement = createNewRule({
  id: 'jsx-opening-element',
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
