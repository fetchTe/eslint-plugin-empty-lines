/**                                                                       @about
@targ: TSCallSignatureDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSCallSignatureDeclaration interface
**Signature:**

```typescript
export interface TSCallSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSCallSignatureDeclaration |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSCallSignatureDeclaration = createNewRule({
  id: 'ts-call-signature-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSCallSignatureDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSCallSignatureDeclaration;
