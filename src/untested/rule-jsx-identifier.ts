/**                                                                       @about
@targ: JSXIdentifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXIdentifier interface
**Signature:**

```typescript
export interface JSXIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| name     |           | string                       |             |
| type     |           | AST_NODE_TYPES.JSXIdentifier |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXIdentifier = createNewRule({
  id: 'jsx-identifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXIdentifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXIdentifier;
