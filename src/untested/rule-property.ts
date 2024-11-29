/**                                                                       @about
@targ: Property type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Property type
**Signature:**

```typescript
export type Property = PropertyComputedName | PropertyNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleProperty = createNewRule({
  id: 'property',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Property(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleProperty;
