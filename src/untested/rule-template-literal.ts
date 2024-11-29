/**                                                                       @about
@targ: TemplateLiteral interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TemplateLiteral interface
**Signature:**

```typescript
export interface TemplateLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                           | Description |
| ----------- | --------- | ------------------------------ | ----------- |
| expressions |           | Expression                     |             |
| quasis      |           | TemplateElement                |             |
| type        |           | AST_NODE_TYPES.TemplateLiteral |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTemplateLiteral = createNewRule({
  id: 'template-literal',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TemplateLiteral(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTemplateLiteral;
