/**                                                                       @about
@targ: TSNumberKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNumberKeyword interface
**Signature:**

```typescript
export interface TSNumberKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSNumberKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNumberKeyword = createNewRule({
  id: 'ts-number-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNumberKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNumberKeyword;
