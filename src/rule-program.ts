/**                                                                       @about
@tbit: targets whole file (two _entire_ milliseconds faster than default rule)
@note: this rule targets the entire program, well rather, the entire file.
@targ: Program interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Program interface
**Signature:**

```typescript
export interface Program extends NodeOrTokenData 
```
**Extends:** NodeOrTokenData

**Properties:**

| Property   | Modifiers | Type                   | Description |
| ---------- | --------- | ---------------------- | ----------- |
| body       |           | ProgramStatement       |             |
| comments   |           | Comment \| undefined   |             |
| sourceType |           | 'module' \| 'script'   |             |
| tokens     |           | Token \| undefined     |             |
| type       |           | AST_NODE_TYPES.Program |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleProgram = createNewRule({
  id: 'program',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Program(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleProgram;
