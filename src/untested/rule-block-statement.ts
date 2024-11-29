/**                                                                       @about
@targ: BlockStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** BlockStatement interface
**Signature:**

```typescript
export interface BlockStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| type     |           | AST_NODE_TYPES.BlockStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleBlockStatement = createNewRule({
  id: 'block-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    BlockStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleBlockStatement;
