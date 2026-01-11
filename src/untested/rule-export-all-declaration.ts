/**                                                                       @about
@targ: ExportAllDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportAllDeclaration interface
**Signature:**

```typescript
export interface ExportAllDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                | Description                                                                  |
| ---------- | --------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                     | The assertions declared for the export.                                      |
| attributes |           | ImportAttribute                     | The attributes declared for the export.                                      |
| exported   |           | Identifier \| `null`                  | The name for the exported items (`as X`). ``null`` if no name is assigned. |
| exportKind |           | ExportKind                          | The kind of the export.                                                      |
| source     |           | StringLiteral                       | The source module being exported from.                                       |
| type       |           | AST_NODE_TYPES.ExportAllDeclaration |                                                                              |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleExportAllDeclaration = createNewRule({
  id: 'export-all-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExportAllDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExportAllDeclaration;
