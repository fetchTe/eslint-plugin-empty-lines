/**                                                                       @about
@targ: JSXOpeningElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXOpeningElement interface
**Signature:**

```typescript
export interface JSXOpeningElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| attributes    |           | (JSXAttribute \| JSXSpreadAttribute)      |             |
| name          |           | JSXTagNameExpression                      |             |
| selfClosing   |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.JSXOpeningElement          |             |
| typeArguments |           | TSTypeParameterInstantiation \| undefined |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXOpeningElement = createNewRule({
  id: 'jsx-opening-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXOpeningElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXOpeningElement;