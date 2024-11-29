/**                                                                       @about
@targ: DoWhileStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** DoWhileStatement interface
**Signature:**

```typescript
export interface DoWhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| test     |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.DoWhileStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleDoWhileStatement = createNewRule({
  id: 'do-while-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    DoWhileStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleDoWhileStatement;