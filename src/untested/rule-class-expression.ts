/**                                                                       @about
@targ: ClassExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassExpression interface
**Signature:**

```typescript
export interface ClassExpression extends ClassBase 
```
**Extends:** ClassBase

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| abstract |           | `false`                          |             |
| declare  |           | `false`                          |             |
| type     |           | AST_NODE_TYPES.ClassExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleClassExpression = createNewRule({
  id: 'class-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ClassExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleClassExpression;
