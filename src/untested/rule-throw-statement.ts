/**                                                                       @about
@targ: ThrowStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ThrowStatement interface
**Signature:**

```typescript
export interface ThrowStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| argument |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ThrowStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleThrowStatement = createNewRule({
  id: 'throw-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ThrowStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleThrowStatement;
