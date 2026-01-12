/**                                                                       @about
@alias: [ts-type]
@tbit: anything that starts with `type`
@note: targets anything that starts with `type`
@targ: TSTypeAliasDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAliasDeclaration interface
**Signature:**

```typescript
export interface TSTypeAliasDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                     |
| -------------- | --------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| declare        |           | boolean                                 | Whether the type was `declare`d.                                                                              |
| id             |           | Identifier                              | The name of the type.                                                                                           |
| type           |           | AST_NODE_TYPES.TSTypeAliasDeclaration   |                                                                                                                 |
| typeAnnotation |           | TypeNode                                | The "value" (type) of the declaration                                                                           |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the type. Empty declaration (`<>`) is different from no declaration. |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeAliasDeclaration = createNewRule({
  id: 'ts-type-alias-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeAliasDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeAliasDeclaration;
