/**                                                                       @about
@targ: TSAbstractMethodDefinition type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractMethodDefinition type
**Signature:**

```typescript
export type TSAbstractMethodDefinition = TSAbstractMethodDefinitionComputedName | TSAbstractMethodDefinitionNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAbstractMethodDefinition = createNewRule({
  id: 'ts-abstract-method-definition',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAbstractMethodDefinition(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAbstractMethodDefinition;
