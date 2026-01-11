/**                                                                       @about
@targ: YieldExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** YieldExpression interface
**Signature:**

```typescript
export interface YieldExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `undefined`        |             |
| delegate |           | boolean                        |             |
| type     |           | AST_NODE_TYPES.YieldExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleYieldExpression = createNewRule({
  id: 'yield-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    YieldExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleYieldExpression;
