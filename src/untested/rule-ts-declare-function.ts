/**                                                                       @about
@targ: TSDeclareFunction type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSDeclareFunction type
**Signature:**

```typescript
export type TSDeclareFunction = TSDeclareFunctionNoDeclare | TSDeclareFunctionWithDeclare;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSDeclareFunction = createNewRule({
  id: 'ts-declare-function',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSDeclareFunction(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSDeclareFunction;
