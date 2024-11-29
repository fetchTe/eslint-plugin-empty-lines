/**                                                                       @about
@targ: TSThisType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSThisType interface
**Signature:**

```typescript
export interface TSThisType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSThisType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSThisType = createNewRule({
  id: 'ts-this-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSThisType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSThisType;
