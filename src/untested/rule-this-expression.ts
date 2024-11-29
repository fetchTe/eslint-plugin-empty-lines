/**                                                                       @about
@targ: ThisExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ThisExpression interface
**Signature:**

```typescript
export interface ThisExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.ThisExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleThisExpression = createNewRule({
  id: 'this-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ThisExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleThisExpression;
