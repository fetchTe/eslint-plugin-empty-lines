/**                                                                       @about
@targ: ImportDeclaration interface
@alt: [Import]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportDeclaration interface
**Signature:**

```typescript
export interface ImportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description                                                                                                                                                                                  |
| ---------- | --------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                  | The assertions declared for the export.                                                                                                                                                      |
| attributes |           | ImportAttribute                  | The attributes declared for the export.                                                                                                                                                      |
| importKind |           | ImportKind                       | The kind of the import.                                                                                                                                                                      |
| source     |           | StringLiteral                    | The source module being imported from.                                                                                                                                                       |
| specifiers |           | ImportClause                     | The specifiers being imported. If this is an empty array then either there are no specifiers: ``` import {} from 'mod'; ``` Or it is a side-effect import: ``` import 'mod'; ``` |
| type       |           | AST_NODE_TYPES.ImportDeclaration |                                                                                                                                                                                              |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportDeclaration = createNewRule({
  id: 'import-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportDeclaration;
