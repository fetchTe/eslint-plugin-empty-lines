/**                                                                       @about
@tbit: a function/method call like `console.log('im a call expression')`
@targ: CallExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** CallExpression interface
**Signature:**

```typescript
export interface CallExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| optional      |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.CallExpression             |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleCallExpression = createNewRule({
  id: 'call-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    CallExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleCallExpression;
