/**                                                                       @about
@targ: JSXExpressionContainer interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXExpressionContainer interface
**Signature:**

```typescript
export interface JSXExpressionContainer extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                  | Description |
| ---------- | --------- | ------------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression      |             |
| type       |           | AST_NODE_TYPES.JSXExpressionContainer |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXExpressionContainer = createNewRule({
  id: 'jsx-expression-container',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXExpressionContainer(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXExpressionContainer;