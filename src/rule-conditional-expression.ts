/**                                                                       @about
@targ: ConditionalExpression interface
@tbit: Conditional (ternary) operator
@alias: [Ternary]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ConditionalExpression interface
**Signature:**

```typescript
export interface ConditionalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                 | Description |
| ---------- | --------- | ------------------------------------ | ----------- |
| alternate  |           | Expression                           |             |
| consequent |           | Expression                           |             |
| test       |           | Expression                           |             |
| type       |           | AST_NODE_TYPES.ConditionalExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleConditionalExpression = createNewRule({
  id: 'conditional-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ConditionalExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleConditionalExpression;
