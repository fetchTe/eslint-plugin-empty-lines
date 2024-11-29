/**                                                                       @about
@targ: TSConstructSignatureDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConstructSignatureDeclaration interface
**Signature:**

```typescript
export interface TSConstructSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                           | Description |
| -------- | --------- | ---------------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSConstructSignatureDeclaration |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSConstructSignatureDeclaration = createNewRule({
  id: 'ts-construct-signature-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSConstructSignatureDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSConstructSignatureDeclaration;
