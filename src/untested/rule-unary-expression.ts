/**                                                                       @about
@targ: UnaryExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** UnaryExpression interface
**Signature:**

```typescript
export interface UnaryExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                           | Description |     |          |          |        |  |
| -------- | --------- | ------------------------------ | ----------- | --- | -------- | -------- | ------ |  |
| operator |           | '!' \| '+'                     | '\~'        | '-' | 'delete' | 'typeof' | 'void' |  |
| type     |           | AST_NODE_TYPES.UnaryExpression |             |     |          |          |        |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleUnaryExpression = createNewRule({
  id: 'unary-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    UnaryExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleUnaryExpression;
