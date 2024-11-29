/**                                                                       @about
@targ: TSEnumMember type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumMember type
**Signature:**

```typescript
export type TSEnumMember = TSEnumMemberComputedName | TSEnumMemberNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSEnumMember = createNewRule({
  id: 'ts-enum-member',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSEnumMember(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSEnumMember;
