/**                                                                       @about
@targ: ForOfStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ForOfStatement interface
**Signature:**

```typescript
export interface ForOfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| await    |           | boolean                       |             |
| body     |           | Statement                     |             |
| left     |           | ForOfInitialiser              |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForOfStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleForOfStatement = createNewRule({
  id: 'for-of-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ForOfStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleForOfStatement;