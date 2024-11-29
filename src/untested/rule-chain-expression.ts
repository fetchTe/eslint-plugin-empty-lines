/**                                                                       @about
@targ: ChainExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ChainExpression interface
**Signature:**

```typescript
export interface ChainExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| expression |           | ChainElement                   |             |
| type       |           | AST_NODE_TYPES.ChainExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleChainExpression = createNewRule({
  id: 'chain-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ChainExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleChainExpression;
