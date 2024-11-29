/**                                                                       @about
@targ: ExportDefaultDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportDefaultDeclaration interface
**Signature:**

```typescript
export interface ExportDefaultDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                                    | Description                                                   |
| ----------- | --------- | --------------------------------------- | ------------------------------------------------------------- |
| declaration |           | DefaultExportDeclarations               | The declaration being exported.                               |
| exportKind  |           | 'value'                                 | The kind of the export. Always `value` for default exports. |
| type        |           | AST_NODE_TYPES.ExportDefaultDeclaration |                                                               |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleExportDefaultDeclaration = createNewRule({
  id: 'export-default-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExportDefaultDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExportDefaultDeclaration;
