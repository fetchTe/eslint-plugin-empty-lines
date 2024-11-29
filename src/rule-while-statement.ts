/**                                                                       @about
@targ: WhileStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** WhileStatement interface
**Signature:**

```typescript
export interface WhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| test     |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.WhileStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleWhileStatement = createNewRule({
  id: 'while-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    WhileStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleWhileStatement;