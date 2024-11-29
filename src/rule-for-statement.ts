/**                                                                       @about
@targ: ForStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ForStatement interface
**Signature:**

```typescript
export interface ForStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |  |
| -------- | --------- | ---------------------------- | ----------- |  |
| body     |           | Statement                    |             |  |
| init     |           | Expression \| ForInitialiser | null        |  |
| test     |           | Expression \| null           |             |  |
| type     |           | AST_NODE_TYPES.ForStatement  |             |  |
| update   |           | Expression \| null           |             |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleForStatement = createNewRule({
  id: 'for-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ForStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleForStatement;