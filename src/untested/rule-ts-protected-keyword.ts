/**                                                                       @about
@targ: TSProtectedKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSProtectedKeyword interface
**Signature:**

```typescript
export interface TSProtectedKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSProtectedKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSProtectedKeyword = createNewRule({
  id: 'ts-protected-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSProtectedKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSProtectedKeyword;
