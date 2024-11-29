/**                                                                       @about
@tbit: a function that is not hoisted and can be named or anonymous
@note: this rule only targets the `BlockStatement` that `ArrowFunctionExpression`
       with direct `ArrayExpression` bodies are exempt from this rule. It's
       also intended to be used in conjunction with the `/function-parameters` rule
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
| expression |           | false                             |             |
| type       |           | AST_NODE_TYPES.FunctionExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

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
