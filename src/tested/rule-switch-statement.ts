/**                                                                       @about
@targ: SwitchStatement interface
@alias: [switch]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchStatement interface
**Signature:**

```typescript
export interface SwitchStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                           | Description |
| ------------ | --------- | ------------------------------ | ----------- |
| cases        |           | SwitchCase                     |             |
| discriminant |           | Expression                     |             |
| type         |           | AST_NODE_TYPES.SwitchStatement |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleSwitchStatement = createNewRule({
  id: 'switch-statement',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    SwitchStatement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleSwitchStatement;
