/**                                                                       @about
@targ: TSIndexedAccessType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIndexedAccessType interface
**Signature:**

```typescript
export interface TSIndexedAccessType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| indexType  |           | TypeNode                           |             |
| objectType |           | TypeNode                           |             |
| type       |           | AST_NODE_TYPES.TSIndexedAccessType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSIndexedAccessType = createNewRule({
  id: 'ts-indexed-access-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSIndexedAccessType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSIndexedAccessType;
