/**                                                                       @about
@targ: ImportExpression interface
@alt: [Import]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportExpression interface
**Signature:**

```typescript
export interface ImportExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description                                      |
| ---------- | --------- | ------------------------------- | ------------------------------------------------ |
| attributes |           | Expression \| `null`              | The attributes declared for the dynamic import.  |
| options    |           | Expression \| `null`              | The options bag declared for the dynamic import. |
| source     |           | Expression                      |                                                  |
| type       |           | AST_NODE_TYPES.ImportExpression |                                                  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportExpression = createNewRule({
  id: 'import-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportExpression;
