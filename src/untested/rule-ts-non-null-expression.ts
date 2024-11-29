/**                                                                       @about
@targ: TSNonNullExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNonNullExpression interface
**Signature:**

```typescript
export interface TSNonNullExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.TSNonNullExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNonNullExpression = createNewRule({
  id: 'ts-non-null-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNonNullExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNonNullExpression;
