/**                                                                       @about
@targ: ClassBody interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassBody interface
**Signature:**

```typescript
export interface ClassBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                     | Description |
| -------- | --------- | ------------------------ | ----------- |
| body     |           | ClassElement             |             |
| type     |           | AST_NODE_TYPES.ClassBody |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleClassBody = createNewRule({
  id: 'class-body',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ClassBody(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleClassBody;
