/**                                                                       @about
@targ: SwitchCase interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchCase interface
**Signature:**

```typescript
export interface SwitchCase extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                      | Description |
| ---------- | --------- | ------------------------- | ----------- |
| consequent |           | Statement                 |             |
| test       |           | Expression \| null        |             |
| type       |           | AST_NODE_TYPES.SwitchCase |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleSwitchCase = createNewRule({
  id: 'switch-case',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    SwitchCase(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleSwitchCase;