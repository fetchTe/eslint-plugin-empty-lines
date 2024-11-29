/**                                                                       @about
@targ: TSBigIntKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSBigIntKeyword interface
**Signature:**

```typescript
export interface TSBigIntKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSBigIntKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSBigIntKeyword = createNewRule({
  id: 'ts-big-int-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSBigIntKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSBigIntKeyword;
