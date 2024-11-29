/**                                                                       @about
@targ: TSSymbolKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSSymbolKeyword interface
**Signature:**

```typescript
export interface TSSymbolKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSSymbolKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSSymbolKeyword = createNewRule({
  id: 'ts-symbol-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSSymbolKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSSymbolKeyword;
