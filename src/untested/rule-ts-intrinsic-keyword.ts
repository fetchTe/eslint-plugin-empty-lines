/**                                                                       @about
@targ: TSIntrinsicKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIntrinsicKeyword interface
**Signature:**

```typescript
export interface TSIntrinsicKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSIntrinsicKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSIntrinsicKeyword = createNewRule({
  id: 'ts-intrinsic-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSIntrinsicKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSIntrinsicKeyword;
