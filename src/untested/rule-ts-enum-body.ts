/**                                                                       @about
@targ: TSEnumBody interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumBody interface
**Signature:**

```typescript
export interface TSEnumBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| members  |           | TSEnumMember              |             |
| type     |           | AST_NODE_TYPES.TSEnumBody |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSEnumBody = createNewRule({
  id: 'ts-enum-body',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSEnumBody(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSEnumBody;
