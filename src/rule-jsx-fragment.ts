/**                                                                       @about
@targ: JSXFragment interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXFragment interface
**Signature:**

```typescript
export interface JSXFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property        | Modifiers | Type                       | Description |
| --------------- | --------- | -------------------------- | ----------- |
| children        |           | JSXChild                   |             |
| closingFragment |           | JSXClosingFragment         |             |
| openingFragment |           | JSXOpeningFragment         |             |
| type            |           | AST_NODE_TYPES.JSXFragment |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXFragment = createNewRule({
  id: 'jsx-fragment',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXFragment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXFragment;