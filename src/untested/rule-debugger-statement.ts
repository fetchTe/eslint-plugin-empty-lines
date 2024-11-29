/**                                                                       @about
@targ: DebuggerStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** DebuggerStatement interface
**Signature:**

```typescript
export interface DebuggerStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.DebuggerStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleDebuggerStatement = createNewRule({
  id: 'debugger-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    DebuggerStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleDebuggerStatement;
