/**                                                                       @about
@targ: TaggedTemplateExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TaggedTemplateExpression interface
**Signature:**

```typescript
export interface TaggedTemplateExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| quasi         |           | TemplateLiteral                           |             |
| tag           |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.TaggedTemplateExpression   |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTaggedTemplateExpression = createNewRule({
  id: 'tagged-template-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TaggedTemplateExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTaggedTemplateExpression;
