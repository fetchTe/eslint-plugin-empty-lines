/**                                                                       @about
@targ: TSAbstractKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractKeyword interface
**Signature:**

```typescript
export interface TSAbstractKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAbstractKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAbstractKeyword = createNewRule({
  id: 'ts-abstract-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAbstractKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAbstractKeyword;
