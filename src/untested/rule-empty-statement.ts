/**                                                                       @about
@targ: EmptyStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** EmptyStatement interface
**Signature:**

```typescript
export interface EmptyStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.EmptyStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleEmptyStatement = createNewRule({
  id: 'empty-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    EmptyStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleEmptyStatement;
