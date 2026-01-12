/**                                                                       @about
@targ: IfStatement interface
@alias: [if]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** IfStatement interface
**Signature:**

```typescript
export interface IfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                       | Description |
| ---------- | --------- | -------------------------- | ----------- |
| alternate  |           | Statement \| `null`          |             |
| consequent |           | Statement                  |             |
| test       |           | Expression                 |             |
| type       |           | AST_NODE_TYPES.IfStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleIfStatement = createNewRule({
  id: 'if-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    IfStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleIfStatement;

