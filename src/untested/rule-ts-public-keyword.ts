/**                                                                       @about
@targ: TSPublicKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPublicKeyword interface
**Signature:**

```typescript
export interface TSPublicKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSPublicKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSPublicKeyword = createNewRule({
  id: 'ts-public-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSPublicKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSPublicKeyword;
