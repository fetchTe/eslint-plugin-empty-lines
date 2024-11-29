/**                                                                       @about
@targ: LogicalExpression interface
@alt: [Binary]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** LogicalExpression interface
**Signature:**

```typescript
export interface LogicalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |  |
| -------- | --------- | -------------------------------- | ----------- |  |
| left     |           | Expression                       |             |  |
| operator |           | '&&' \| '??'                     | '||'        |  |
| right    |           | Expression                       |             |  |
| type     |           | AST_NODE_TYPES.LogicalExpression |             |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleLogicalExpression = createNewRule({
  id: 'logical-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    LogicalExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleLogicalExpression;
