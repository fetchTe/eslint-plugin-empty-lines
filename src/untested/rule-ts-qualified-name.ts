/**                                                                       @about
@targ: TSQualifiedName interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSQualifiedName interface
**Signature:**

```typescript
export interface TSQualifiedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| left     |           | EntityName                     |             |
| right    |           | Identifier                     |             |
| type     |           | AST_NODE_TYPES.TSQualifiedName |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSQualifiedName = createNewRule({
  id: 'ts-qualified-name',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSQualifiedName(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSQualifiedName;
