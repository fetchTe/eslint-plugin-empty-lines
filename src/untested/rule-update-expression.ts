/**                                                                       @about
@targ: UpdateExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** UpdateExpression interface
**Signature:**

```typescript
export interface UpdateExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| operator |           | `++` \| `--`                    |             |
| type     |           | AST_NODE_TYPES.UpdateExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleUpdateExpression = createNewRule({
  id: 'update-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    UpdateExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleUpdateExpression;
