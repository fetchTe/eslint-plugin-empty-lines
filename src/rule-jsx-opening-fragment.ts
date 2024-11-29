/**                                                                       @about
@targ: JSXOpeningFragment interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXOpeningFragment interface
**Signature:**

```typescript
export interface JSXOpeningFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXOpeningFragment |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXOpeningFragment = createNewRule({
  id: 'jsx-opening-fragment',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXOpeningFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXOpeningFragment;