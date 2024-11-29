/**                                                                       @about
@targ: ClassDeclaration type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassDeclaration type
**Signature:**

```typescript
export type ClassDeclaration = ClassDeclarationWithName | ClassDeclarationWithOptionalName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleClassDeclaration = createNewRule({
  id: 'class-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ClassDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleClassDeclaration;
