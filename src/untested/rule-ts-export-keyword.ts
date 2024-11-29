/**                                                                       @about
@targ: TSExportKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExportKeyword interface
**Signature:**

```typescript
export interface TSExportKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSExportKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSExportKeyword = createNewRule({
  id: 'ts-export-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSExportKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSExportKeyword;
