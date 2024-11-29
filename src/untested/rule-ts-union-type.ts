/**                                                                       @about
@targ: TSUnionType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUnionType interface
**Signature:**

```typescript
export interface TSUnionType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnionType |             |
| types    |           | TypeNode                   |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSUnionType = createNewRule({
  id: 'ts-union-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSUnionType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSUnionType;
