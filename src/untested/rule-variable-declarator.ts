/**                                                                       @about
@targ: VariableDeclarator type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** VariableDeclarator type
**Signature:**

```typescript
export type VariableDeclarator = LetOrConstOrVarDeclarator | UsingDeclarator;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleVariableDeclarator = createNewRule({
  id: 'variable-declarator',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    VariableDeclarator(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleVariableDeclarator;
