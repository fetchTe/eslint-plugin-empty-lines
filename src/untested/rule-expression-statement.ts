/**                                                                       @about
@targ: ExpressionStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExpressionStatement interface
**Signature:**

```typescript
export interface ExpressionStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| directive  |           | string \| `undefined`                |             |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.ExpressionStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleExpressionStatement = createNewRule({
  id: 'expression-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExpressionStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExpressionStatement;
