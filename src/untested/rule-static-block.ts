/**                                                                       @about
@targ: StaticBlock interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** StaticBlock interface
**Signature:**

```typescript
export interface StaticBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | Statement                  |             |
| type     |           | AST_NODE_TYPES.StaticBlock |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleStaticBlock = createNewRule({
  id: 'static-block',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    StaticBlock(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleStaticBlock;
