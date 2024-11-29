/**                                                                       @about
@targ: TSBooleanKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSBooleanKeyword interface
**Signature:**

```typescript
export interface TSBooleanKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSBooleanKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSBooleanKeyword = createNewRule({
  id: 'ts-boolean-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSBooleanKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSBooleanKeyword;
