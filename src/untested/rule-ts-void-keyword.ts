/**                                                                       @about
@targ: TSVoidKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSVoidKeyword interface
**Signature:**

```typescript
export interface TSVoidKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSVoidKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSVoidKeyword = createNewRule({
  id: 'ts-void-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSVoidKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSVoidKeyword;
