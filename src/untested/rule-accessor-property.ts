/**                                                                       @about
@targ: AccessorProperty type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** AccessorProperty type
**Signature:**

```typescript
export type AccessorProperty = AccessorPropertyComputedName | AccessorPropertyNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleAccessorProperty = createNewRule({
  id: 'accessor-property',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    AccessorProperty(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleAccessorProperty;
