/**                                                                       @about
@targ: TSNeverKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNeverKeyword interface
**Signature:**

```typescript
export interface TSNeverKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSNeverKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNeverKeyword = createNewRule({
  id: 'ts-never-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNeverKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNeverKeyword;
