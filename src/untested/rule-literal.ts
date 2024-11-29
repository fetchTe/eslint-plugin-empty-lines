/**                                                                       @about
@targ: Literal type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Literal type
**Signature:**

```typescript
export type Literal = BigIntLiteral | BooleanLiteral | NullLiteral | NumberLiteral | RegExpLiteral | StringLiteral;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleLiteral = createNewRule({
  id: 'literal',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Literal(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleLiteral;
