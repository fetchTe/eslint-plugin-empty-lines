/**                                                                       @about
@targ: WithStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** WithStatement interface
**Signature:**

```typescript
export interface WithStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | Statement                    |             |
| object   |           | Expression                   |             |
| type     |           | AST_NODE_TYPES.WithStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleWithStatement = createNewRule({
  id: 'with-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    WithStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleWithStatement;
