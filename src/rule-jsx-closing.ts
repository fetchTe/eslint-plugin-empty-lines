/**                                                                       @about
@tbit: includes both `JSXClosingElement` and `JSXClosingFragment`
@note: includes both `JSXClosingElement` and `JSXClosingFragment`
@targ: JSXClosingElement, JSXClosingFragment
@docs: [JSXClosingElement, JSXClosingFragment]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXClosingFragment = createNewRule({
  id: 'jsx-closing-fragment',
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
