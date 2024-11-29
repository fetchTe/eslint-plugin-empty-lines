/**                                                                       @about
@targ: MemberExpression type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** MemberExpression type
**Signature:**

```typescript
export type MemberExpression = MemberExpressionComputedName | MemberExpressionNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleMemberExpression = createNewRule({
  id: 'member-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    MemberExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleMemberExpression;
