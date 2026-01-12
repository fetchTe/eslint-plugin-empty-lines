/**                                                                       @about
@targ: ExportNamedDeclaration type
@alt: [Export]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleExportNamedDeclaration = createNewRule({
  id: 'export-named-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExportNamedDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExportNamedDeclaration;
