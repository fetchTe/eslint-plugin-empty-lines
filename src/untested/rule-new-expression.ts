/**                                                                       @about
@targ: NewExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** NewExpression interface
**Signature:**

```typescript
export interface NewExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.NewExpression              |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleNewExpression = createNewRule({
  id: 'new-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    NewExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleNewExpression;
