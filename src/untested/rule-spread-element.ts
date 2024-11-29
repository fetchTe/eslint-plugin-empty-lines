/**                                                                       @about
@targ: SpreadElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** SpreadElement interface
**Signature:**

```typescript
export interface SpreadElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| argument |           | Expression                   |             |
| type     |           | AST_NODE_TYPES.SpreadElement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleSpreadElement = createNewRule({
  id: 'spread-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    SpreadElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleSpreadElement;
