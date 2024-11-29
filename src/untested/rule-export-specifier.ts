/**                                                                       @about
@targ: ExportSpecifier type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportSpecifier type
**Signature:**

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleExportSpecifier = createNewRule({
  id: 'export-specifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ExportSpecifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleExportSpecifier;
