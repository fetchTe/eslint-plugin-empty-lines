/**                                                                       @about
@targ: JSXMemberExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXMemberExpression interface
**Signature:**

```typescript
export interface JSXMemberExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| object   |           | JSXTagNameExpression               |             |
| property |           | JSXIdentifier                      |             |
| type     |           | AST_NODE_TYPES.JSXMemberExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXMemberExpression = createNewRule({
  id: 'jsx-member-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXMemberExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXMemberExpression;
