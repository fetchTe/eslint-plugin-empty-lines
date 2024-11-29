/**                                                                       @about
@targ: ArrowFunctionExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrowFunctionExpression interface
**Signature:**

```typescript
export interface ArrowFunctionExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description |
| -------------- | --------- | --------------------------------------- | ----------- |
| async          |           | boolean                                 |             |
| body           |           | BlockStatement \| Expression            |             |
| expression     |           | boolean                                 |             |
| generator      |           | boolean                                 |             |
| id             |           | null                                    |             |
| params         |           | Parameter                               |             |
| returnType     |           | TSTypeAnnotation \| undefined           |             |
| type           |           | AST_NODE_TYPES.ArrowFunctionExpression  |             |
| typeParameters |           | TSTypeParameterDeclaration \| undefined |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleArrowFunctionExpression = createNewRule({
  id: 'arrow-function-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ArrowFunctionExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleArrowFunctionExpression;