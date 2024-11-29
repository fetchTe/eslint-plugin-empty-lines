/**                                                                       @about
@targ: TSNullKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNullKeyword interface
**Signature:**

```typescript
export interface TSNullKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSNullKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNullKeyword = createNewRule({
  id: 'ts-null-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNullKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNullKeyword;
