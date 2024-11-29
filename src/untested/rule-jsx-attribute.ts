/**                                                                       @about
@targ: JSXAttribute interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXAttribute interface
**Signature:**

```typescript
export interface JSXAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |      |  |
| -------- | --------- | ---------------------------------- | ----------- | ---- |  |
| name     |           | JSXIdentifier \| JSXNamespacedName |             |      |  |
| type     |           | AST_NODE_TYPES.JSXAttribute        |             |      |  |
| value    |           | JSXElement \| JSXExpression        | Literal     | null |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXAttribute = createNewRule({
  id: 'jsx-attribute',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXAttribute(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXAttribute;
