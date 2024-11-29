/**                                                                       @about
@targ: LabeledStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** LabeledStatement interface
**Signature:**

```typescript
export interface LabeledStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| label    |           | Identifier                      |             |
| type     |           | AST_NODE_TYPES.LabeledStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleLabeledStatement = createNewRule({
  id: 'labeled-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    LabeledStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleLabeledStatement;
