/**                                                                       @about
@targ: JSXElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXElement interface
**Signature:**

```typescript
export interface JSXElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| children       |           | JSXChild                  |             |
| closingElement |           | JSXClosingElement \| null |             |
| openingElement |           | JSXOpeningElement         |             |
| type           |           | AST_NODE_TYPES.JSXElement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXElement = createNewRule({
  id: 'jsx-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXElement;