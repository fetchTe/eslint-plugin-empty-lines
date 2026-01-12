/**                                                                       @about
@targ: ReturnStatement interface
@alias: [return]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ReturnStatement interface
**Signature:**

```typescript
export interface ReturnStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `null`             |             |
| type     |           | AST_NODE_TYPES.ReturnStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleReturnStatement = createNewRule({
  id: 'return-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ReturnStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleReturnStatement;
