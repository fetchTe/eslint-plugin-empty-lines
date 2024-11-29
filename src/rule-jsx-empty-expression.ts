/**                                                                       @about
@targ: JSXEmptyExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXEmptyExpression interface
**Signature:**

```typescript
export interface JSXEmptyExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXEmptyExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXEmptyExpression = createNewRule({
  id: 'jsx-empty-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXEmptyExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXEmptyExpression;