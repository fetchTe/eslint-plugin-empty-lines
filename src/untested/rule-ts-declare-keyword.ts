/**                                                                       @about
@targ: TSDeclareKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSDeclareKeyword interface
**Signature:**

```typescript
export interface TSDeclareKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSDeclareKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSDeclareKeyword = createNewRule({
  id: 'ts-declare-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSDeclareKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSDeclareKeyword;
