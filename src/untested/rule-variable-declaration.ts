/**                                                                       @about
@targ: VariableDeclaration type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** VariableDeclaration type
**Signature:**

```typescript
export type VariableDeclaration = LetOrConstOrVarDeclaration | UsingDeclaration;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleVariableDeclaration = createNewRule({
  id: 'variable-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    VariableDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleVariableDeclaration;
