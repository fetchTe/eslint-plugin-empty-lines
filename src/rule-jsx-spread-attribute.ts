/**                                                                       @about
@targ: JSXSpreadAttribute interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXSpreadAttribute interface
**Signature:**

```typescript
export interface JSXSpreadAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| argument |           | Expression                        |             |
| type     |           | AST_NODE_TYPES.JSXSpreadAttribute |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleJSXSpreadAttribute = createNewRule({
  id: 'jsx-spread-attribute',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXSpreadAttribute(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXSpreadAttribute;