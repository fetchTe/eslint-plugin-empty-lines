/**                                                                       @about
@targ: PropertyDefinition type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** PropertyDefinition type
**Signature:**

```typescript
export type PropertyDefinition = PropertyDefinitionComputedName | PropertyDefinitionNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const rulePropertyDefinition = createNewRule({
  id: 'property-definition',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    PropertyDefinition(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default rulePropertyDefinition;
