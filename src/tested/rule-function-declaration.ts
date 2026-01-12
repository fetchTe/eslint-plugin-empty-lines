/**                                                                       @about
@targ: FunctionDeclaration type
@alt: [function]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionDeclaration type
**Signature:**

```typescript
export type FunctionDeclaration = FunctionDeclarationWithName | FunctionDeclarationWithOptionalName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleFunctionDeclaration = createNewRule({
  id: 'function-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    FunctionDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleFunctionDeclaration;
