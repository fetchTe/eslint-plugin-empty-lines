/**                                                                       @about
@targ: ImportDefaultSpecifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportDefaultSpecifier interface
**Signature:**

```typescript
export interface ImportDefaultSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                  | Description |
| -------- | --------- | ------------------------------------- | ----------- |
| local    |           | Identifier                            |             |
| type     |           | AST_NODE_TYPES.ImportDefaultSpecifier |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportDefaultSpecifier = createNewRule({
  id: 'import-default-specifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportDefaultSpecifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportDefaultSpecifier;
