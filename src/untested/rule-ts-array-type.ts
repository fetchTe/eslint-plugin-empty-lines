/**                                                                       @about
@targ: TSArrayType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSArrayType interface
**Signature:**

```typescript
export interface TSArrayType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                       | Description |
| ----------- | --------- | -------------------------- | ----------- |
| elementType |           | TypeNode                   |             |
| type        |           | AST_NODE_TYPES.TSArrayType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSArrayType = createNewRule({
  id: 'ts-array-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSArrayType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSArrayType;
