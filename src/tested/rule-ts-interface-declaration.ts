/**                                                                       @about
@alias: [ts-interface]
@targ: TSInterfaceDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceDeclaration interface
**Signature:**

```typescript
export interface TSInterfaceDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                          |
| -------------- | --------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| body           |           | TSInterfaceBody                         | The body of the interface                                                                                            |
| declare        |           | boolean                                 | Whether the interface was `declare`d                                                                               |
| extends        |           | TSInterfaceHeritage                     | The types this interface `extends`                                                                                 |
| id             |           | Identifier                              | The name of this interface                                                                                           |
| type           |           | AST_NODE_TYPES.TSInterfaceDeclaration   |                                                                                                                      |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the interface. Empty declaration (`<>`) is different from no declaration. |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSInterfaceDeclaration = createNewRule({
  id: 'ts-interface-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSInterfaceDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSInterfaceDeclaration;
