/**                                                                       @about
@targ: JSXSpreadChild interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXSpreadChild interface
**Signature:**

```typescript
export interface JSXSpreadChild extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description |
| ---------- | --------- | -------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression |             |
| type       |           | AST_NODE_TYPES.JSXSpreadChild    |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXSpreadChild = createNewRule({
  id: 'jsx-spread-child',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXSpreadChild(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXSpreadChild;
