/**                                                                       @about
@targ: AssignmentExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** AssignmentExpression interface
**Signature:**

```typescript
export interface AssignmentExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                | Description |
| -------- | --------- | ----------------------------------- | ----------- |
| left     |           | Expression                          |             |
| operator |           | ValueOf<AssignmentOperatorToText>   |             |
| right    |           | Expression                          |             |
| type     |           | AST_NODE_TYPES.AssignmentExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleAssignmentExpression = createNewRule({
  id: 'assignment-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    AssignmentExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleAssignmentExpression;
