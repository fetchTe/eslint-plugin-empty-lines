/**                                                                       @about
@targ: TemplateElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TemplateElement interface
**Signature:**

```typescript
export interface TemplateElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| tail     |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TemplateElement   |             |
| value    |           | { cooked: string; raw: string; } |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTemplateElement = createNewRule({
  id: 'template-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TemplateElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTemplateElement;
