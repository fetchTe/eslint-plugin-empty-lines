/**                                                                       @about
@tbit: a non-hoisted function that is named or anonymous
@alt: [function]
@targ: FunctionExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionExpression interface
**Signature:**

```typescript
export interface FunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| body       |           | BlockStatement                    |             |
| expression |           | `false`                             |             |
| type       |           | AST_NODE_TYPES.FunctionExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleFunctionExpression = createNewRule({
  id: 'function-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    FunctionExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleFunctionExpression;
