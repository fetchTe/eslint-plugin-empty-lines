/**                                                                       @about
@targ: TryStatement interface
@alias: [try]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TryStatement interface
**Signature:**

```typescript
export interface TryStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                        | Description |
| --------- | --------- | --------------------------- | ----------- |
| block     |           | BlockStatement              |             |
| finalizer |           | BlockStatement \| `null`      |             |
| handler   |           | CatchClause \| `null`         |             |
| type      |           | AST_NODE_TYPES.TryStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTryStatement = createNewRule({
  id: 'try-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TryStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTryStatement;
