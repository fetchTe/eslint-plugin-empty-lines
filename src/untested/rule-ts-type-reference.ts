/**                                                                       @about
@targ: TSTypeReference interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeReference interface
**Signature:**

```typescript
export interface TSTypeReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSTypeReference            |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
| typeName      |           | EntityName                                |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeReference = createNewRule({
  id: 'ts-type-reference',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeReference(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeReference;
