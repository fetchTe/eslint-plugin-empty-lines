/**                                                                       @about
@targ: SequenceExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** SequenceExpression interface
**Signature:**

```typescript
export interface SequenceExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| expressions |           | Expression                        |             |
| type        |           | AST_NODE_TYPES.SequenceExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleSequenceExpression = createNewRule({
  id: 'sequence-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    SequenceExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleSequenceExpression;
