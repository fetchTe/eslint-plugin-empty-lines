/**                                                                       @about
@targ: TSImportEqualsDeclaration type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSImportEqualsDeclaration type
**Signature:**

```typescript
export type TSImportEqualsDeclaration = TSImportEqualsNamespaceDeclaration | TSImportEqualsRequireDeclaration;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSImportEqualsDeclaration = createNewRule({
  id: 'ts-import-equals-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSImportEqualsDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSImportEqualsDeclaration;
