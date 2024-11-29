/**                                                                       @about
@targ: TSTupleType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTupleType interface
**Signature:**

```typescript
export interface TSTupleType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                       | Description |
| ------------ | --------- | -------------------------- | ----------- |
| elementTypes |           | TypeNode                   |             |
| type         |           | AST_NODE_TYPES.TSTupleType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTupleType = createNewRule({
  id: 'ts-tuple-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTupleType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTupleType;
