/**                                                                       @about
@targ: TSAsyncKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAsyncKeyword interface
**Signature:**

```typescript
export interface TSAsyncKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAsyncKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAsyncKeyword = createNewRule({
  id: 'ts-async-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAsyncKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAsyncKeyword;
