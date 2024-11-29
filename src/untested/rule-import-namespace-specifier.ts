/**                                                                       @about
@targ: ImportNamespaceSpecifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportNamespaceSpecifier interface
**Signature:**

```typescript
export interface ImportNamespaceSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                    | Description |
| -------- | --------- | --------------------------------------- | ----------- |
| local    |           | Identifier                              |             |
| type     |           | AST_NODE_TYPES.ImportNamespaceSpecifier |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportNamespaceSpecifier = createNewRule({
  id: 'import-namespace-specifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportNamespaceSpecifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportNamespaceSpecifier;
