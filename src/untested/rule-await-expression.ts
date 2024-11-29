/**                                                                       @about
@targ: AwaitExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** AwaitExpression interface
**Signature:**

```typescript
export interface AwaitExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression                     |             |
| type     |           | AST_NODE_TYPES.AwaitExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleAwaitExpression = createNewRule({
  id: 'await-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    AwaitExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleAwaitExpression;
