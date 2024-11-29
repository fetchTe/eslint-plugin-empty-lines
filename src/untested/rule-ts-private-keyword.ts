/**                                                                       @about
@targ: TSPrivateKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPrivateKeyword interface
**Signature:**

```typescript
export interface TSPrivateKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSPrivateKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSPrivateKeyword = createNewRule({
  id: 'ts-private-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSPrivateKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSPrivateKeyword;
