/**                                                                       @about
@targ: MethodDefinition type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** MethodDefinition type
**Signature:**

```typescript
export type MethodDefinition = MethodDefinitionComputedName | MethodDefinitionNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleMethodDefinition = createNewRule({
  id: 'method-definition',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    MethodDefinition(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleMethodDefinition;
