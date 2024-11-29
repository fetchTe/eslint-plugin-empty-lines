/**                                                                       @about
@targ: TSModuleDeclaration type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSModuleDeclaration type
**Signature:**

```typescript
export type TSModuleDeclaration = TSModuleDeclarationGlobal | TSModuleDeclarationModule | TSModuleDeclarationNamespace;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSModuleDeclaration = createNewRule({
  id: 'ts-module-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSModuleDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSModuleDeclaration;
