/**                                                                       @about
@targ: TSTypeParameterDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameterDeclaration interface
**Signature:**

```typescript
export interface TSTypeParameterDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| params   |           | TSTypeParameter                           |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterDeclaration |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeParameterDeclaration = createNewRule({
  id: 'ts-type-parameter-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeParameterDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeParameterDeclaration;
