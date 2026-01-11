/**                                                                       @about
@targ: TSEmptyBodyFunctionExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEmptyBodyFunctionExpression interface
**Signature:**

```typescript
export interface TSEmptyBodyFunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property | Modifiers | Type                                         | Description |
| -------- | --------- | -------------------------------------------- | ----------- |
| body     |           | `null`                                         |             |
| id       |           | `null`                                         |             |
| type     |           | AST_NODE_TYPES.TSEmptyBodyFunctionExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSEmptyBodyFunctionExpression = createNewRule({
  id: 'ts-empty-body-function-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSEmptyBodyFunctionExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSEmptyBodyFunctionExpression;
