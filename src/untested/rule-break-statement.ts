/**                                                                       @about
@targ: BreakStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** BreakStatement interface
**Signature:**

```typescript
export interface BreakStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| label    |           | Identifier \| `null`            |             |
| type     |           | AST_NODE_TYPES.BreakStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleBreakStatement = createNewRule({
  id: 'break-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    BreakStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleBreakStatement;
