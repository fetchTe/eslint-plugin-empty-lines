/**                                                                       @about
@targ: TSStringKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSStringKeyword interface
**Signature:**

```typescript
export interface TSStringKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSStringKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSStringKeyword = createNewRule({
  id: 'ts-string-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSStringKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSStringKeyword;
