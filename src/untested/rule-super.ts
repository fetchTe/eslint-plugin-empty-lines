/**                                                                       @about
@targ: Super interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Super interface
**Signature:**

```typescript
export interface Super extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                 | Description |
| -------- | --------- | -------------------- | ----------- |
| type     |           | AST_NODE_TYPES.Super |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleSuper = createNewRule({
  id: 'super',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Super(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleSuper;
