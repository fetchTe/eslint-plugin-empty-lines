/**                                                                       @about
@targ: TSObjectKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSObjectKeyword interface
**Signature:**

```typescript
export interface TSObjectKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSObjectKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSObjectKeyword = createNewRule({
  id: 'ts-object-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSObjectKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSObjectKeyword;
