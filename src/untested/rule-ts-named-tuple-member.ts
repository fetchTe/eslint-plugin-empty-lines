/**                                                                       @about
@targ: TSNamedTupleMember interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNamedTupleMember interface
**Signature:**

```typescript
export interface TSNamedTupleMember extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| elementType |           | TypeNode                          |             |
| label       |           | Identifier                        |             |
| optional    |           | boolean                           |             |
| type        |           | AST_NODE_TYPES.TSNamedTupleMember |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNamedTupleMember = createNewRule({
  id: 'ts-named-tuple-member',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNamedTupleMember(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNamedTupleMember;
