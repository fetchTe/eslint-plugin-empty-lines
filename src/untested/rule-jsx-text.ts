/**                                                                       @about
@targ: JSXText interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXText interface
**Signature:**

```typescript
export interface JSXText extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                   | Description |
| -------- | --------- | ---------------------- | ----------- |
| raw      |           | string                 |             |
| type     |           | AST_NODE_TYPES.JSXText |             |
| value    |           | string                 |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleJSXText = createNewRule({
  id: 'jsx-text',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    JSXText(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleJSXText;
