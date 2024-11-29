/**                                                                       @about
@targ: TSInstantiationExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInstantiationExpression interface
**Signature:**

```typescript
export interface TSInstantiationExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                     | Description |
| ------------- | --------- | ---------------------------------------- | ----------- |
| expression    |           | Expression                               |             |
| type          |           | AST_NODE_TYPES.TSInstantiationExpression |             |
| typeArguments |           | TSTypeParameterInstantiation             |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSInstantiationExpression = createNewRule({
  id: 'ts-instantiation-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSInstantiationExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSInstantiationExpression;
