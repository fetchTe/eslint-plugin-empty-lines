/**                                                                       @about
@targ: TSUndefinedKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUndefinedKeyword interface
**Signature:**

```typescript
export interface TSUndefinedKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUndefinedKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSUndefinedKeyword = createNewRule({
  id: 'ts-undefined-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSUndefinedKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSUndefinedKeyword;
