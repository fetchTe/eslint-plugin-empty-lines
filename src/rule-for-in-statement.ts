/**                                                                       @about
@targ: ForInStatement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ForInStatement interface
**Signature:**

```typescript
export interface ForInStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| left     |           | ForInitialiser                |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForInStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleForInStatement = createNewRule({
  id: 'for-in-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ForInStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleForInStatement;