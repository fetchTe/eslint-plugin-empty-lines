/**                                                                       @about
@targ: TSAnyKeyword interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAnyKeyword interface
**Signature:**

```typescript
export interface TSAnyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAnyKeyword |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAnyKeyword = createNewRule({
  id: 'ts-any-keyword',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAnyKeyword(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAnyKeyword;
