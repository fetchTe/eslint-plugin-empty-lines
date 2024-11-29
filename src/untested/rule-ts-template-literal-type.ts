/**                                                                       @about
@targ: TSTemplateLiteralType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTemplateLiteralType interface
**Signature:**

```typescript
export interface TSTemplateLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description |
| -------- | --------- | ------------------------------------ | ----------- |
| quasis   |           | TemplateElement                      |             |
| type     |           | AST_NODE_TYPES.TSTemplateLiteralType |             |
| types    |           | TypeNode                             |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTemplateLiteralType = createNewRule({
  id: 'ts-template-literal-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTemplateLiteralType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTemplateLiteralType;
