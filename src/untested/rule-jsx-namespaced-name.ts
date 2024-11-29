/**                                                                       @about
@targ: JSXNamespacedName interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXNamespacedName interface
**Signature:**

```typescript
export interface JSXNamespacedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                             | Description |
| --------- | --------- | -------------------------------- | ----------- |
| name      |           | JSXIdentifier                    |             |
| namespace |           | JSXIdentifier                    |             |
| type      |           | AST_NODE_TYPES.JSXNamespacedName |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXNamespacedName = createNewRule({
  id: 'jsx-namespaced-name',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXNamespacedName(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXNamespacedName;
