/**                                                                       @about
@targ: TSStaticKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSStaticKeyword interface
**Signature:**

```typescript
export interface TSStaticKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSStaticKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSStaticKeyword = createNewRule({
  id: 'ts-static-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSStaticKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSStaticKeyword;
