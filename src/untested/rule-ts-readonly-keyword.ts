/**                                                                       @about
@targ: TSReadonlyKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSReadonlyKeyword interface
**Signature:**

```typescript
export interface TSReadonlyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSReadonlyKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSReadonlyKeyword = createNewRule({
  id: 'ts-readonly-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSReadonlyKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSReadonlyKeyword;
