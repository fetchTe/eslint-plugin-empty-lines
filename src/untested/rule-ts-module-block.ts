/**                                                                       @about
@targ: TSModuleBlock interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSModuleBlock interface
**Signature:**

```typescript
export interface TSModuleBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | ProgramStatement             |             |
| type     |           | AST_NODE_TYPES.TSModuleBlock |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSModuleBlock = createNewRule({
  id: 'ts-module-block',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSModuleBlock(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSModuleBlock;
