/**                                                                       @about
@targ: JSXClosingElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXClosingElement interface
**Signature:**

```typescript
export interface JSXClosingElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | JSXTagNameExpression             |             |
| type     |           | AST_NODE_TYPES.JSXClosingElement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXClosingElement = createNewRule({
  id: 'jsx-closing-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXClosingElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXClosingElement;
