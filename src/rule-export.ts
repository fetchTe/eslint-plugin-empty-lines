/**                                                                       @about
@tbit: targets `export {these, typesOf, exporters}`
@notes: modified version of `ExportNamedDeclaration` that only targets `ExportSpecifier`
      and ignores others like `VariableDeclaration` and `ExportNamedDeclaration`
@targ: ExportNamedDeclaration ExportSpecifier
@alt: [ExportNamedDeclaration]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type > ExportSpecifier type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```

***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleExportNamedDeclaration = createNewRule({
  id: 'export-named-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExportNamedDeclaration(node) {
      node.specifiers.length > 0
        && checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExportNamedDeclaration;
