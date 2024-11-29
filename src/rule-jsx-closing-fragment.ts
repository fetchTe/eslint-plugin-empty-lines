/**                                                                       @about
@targ: JSXClosingFragment interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXClosingFragment interface
**Signature:**

```typescript
export interface JSXClosingFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXClosingFragment |             |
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
    JSXClosingFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXClosingFragment;