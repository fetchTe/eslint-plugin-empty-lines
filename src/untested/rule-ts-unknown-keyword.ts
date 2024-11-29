/**                                                                       @about
@targ: TSUnknownKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUnknownKeyword interface
**Signature:**

```typescript
export interface TSUnknownKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnknownKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSUnknownKeyword = createNewRule({
  id: 'ts-unknown-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSUnknownKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSUnknownKeyword;
