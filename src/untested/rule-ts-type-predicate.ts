/**                                                                       @about
@targ: TSTypePredicate interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypePredicate interface
**Signature:**

```typescript
export interface TSTypePredicate extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| asserts        |           | boolean                        |             |
| parameterName  |           | Identifier \| TSThisType       |             |
| type           |           | AST_NODE_TYPES.TSTypePredicate |             |
| typeAnnotation |           | TSTypeAnnotation \| `null`       |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypePredicate = createNewRule({
  id: 'ts-type-predicate',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypePredicate(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypePredicate;
