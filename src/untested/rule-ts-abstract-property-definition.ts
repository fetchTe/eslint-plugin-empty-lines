/**                                                                       @about
@targ: TSAbstractPropertyDefinition type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractPropertyDefinition type
**Signature:**

```typescript
export type TSAbstractPropertyDefinition = TSAbstractPropertyDefinitionComputedName | TSAbstractPropertyDefinitionNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAbstractPropertyDefinition = createNewRule({
  id: 'ts-abstract-property-definition',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAbstractPropertyDefinition(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAbstractPropertyDefinition;
