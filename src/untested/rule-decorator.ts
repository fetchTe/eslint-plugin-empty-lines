/**                                                                       @about
@targ: Decorator interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Decorator interface
**Signature:**

```typescript
export interface Decorator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                     | Description |
| ---------- | --------- | ------------------------ | ----------- |
| expression |           | LeftHandSideExpression   |             |
| type       |           | AST_NODE_TYPES.Decorator |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleDecorator = createNewRule({
  id: 'decorator',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Decorator(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleDecorator;
