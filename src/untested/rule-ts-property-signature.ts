/**                                                                       @about
@targ: TSPropertySignature type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPropertySignature type
**Signature:**

```typescript
export type TSPropertySignature = TSPropertySignatureComputedName | TSPropertySignatureNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSPropertySignature = createNewRule({
  id: 'ts-property-signature',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSPropertySignature(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSPropertySignature;
