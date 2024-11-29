/**                                                                       @about
@targ: TSIntersectionType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIntersectionType interface
**Signature:**

```typescript
export interface TSIntersectionType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSIntersectionType |             |
| types    |           | TypeNode                          |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSIntersectionType = createNewRule({
  id: 'ts-intersection-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSIntersectionType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSIntersectionType;
