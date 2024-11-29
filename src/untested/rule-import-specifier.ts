/**                                                                       @about
@targ: ImportSpecifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportSpecifier interface
**Signature:**

```typescript
export interface ImportSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| imported   |           | Identifier \| StringLiteral    |             |
| importKind |           | ImportKind                     |             |
| local      |           | Identifier                     |             |
| type       |           | AST_NODE_TYPES.ImportSpecifier |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportSpecifier = createNewRule({
  id: 'import-specifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportSpecifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportSpecifier;
