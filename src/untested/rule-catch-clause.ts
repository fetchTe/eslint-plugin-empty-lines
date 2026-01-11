/**                                                                       @about
@targ: CatchClause interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** CatchClause interface
**Signature:**

```typescript
export interface CatchClause extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | BlockStatement             |             |
| param    |           | BindingName \| `null`        |             |
| type     |           | AST_NODE_TYPES.CatchClause |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleCatchClause = createNewRule({
  id: 'catch-clause',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    CatchClause(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleCatchClause;
