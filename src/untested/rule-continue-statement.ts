/**                                                                       @about
@targ: ContinueStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ContinueStatement interface
**Signature:**

```typescript
export interface ContinueStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| label    |           | Identifier \| `null`               |             |
| type     |           | AST_NODE_TYPES.ContinueStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleContinueStatement = createNewRule({
  id: 'continue-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ContinueStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleContinueStatement;
