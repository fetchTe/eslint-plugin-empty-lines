/**                                                                       @about
@tbit: convenience/rule - targets `JSXElement` and `JSXFragment`
@note: convenience/rule - targets `JSXElement` and `JSXFragment`
@targ: JSXElement, JSXFragment
@alt: [JSXElement, JSXFragment]
@docs: [JSXElement, JSXFragment]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSX = createNewRule({
  id: 'jsx',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
    JSXFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSX;
