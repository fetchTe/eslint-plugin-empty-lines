/**                                                                       @about
@targ: TSMethodSignature type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSMethodSignature type
**Signature:**

```typescript
export type TSMethodSignature = TSMethodSignatureComputedName | TSMethodSignatureNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSMethodSignature = createNewRule({
  id: 'ts-method-signature',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSMethodSignature(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSMethodSignature;
