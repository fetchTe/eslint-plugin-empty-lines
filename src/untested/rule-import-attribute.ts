/**                                                                       @about
@targ: ImportAttribute interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportAttribute interface
**Signature:**

```typescript
export interface ImportAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| key      |           | Identifier \| Literal          |             |
| type     |           | AST_NODE_TYPES.ImportAttribute |             |
| value    |           | Literal                        |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleImportAttribute = createNewRule({
  id: 'import-attribute',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ImportAttribute(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleImportAttribute;
