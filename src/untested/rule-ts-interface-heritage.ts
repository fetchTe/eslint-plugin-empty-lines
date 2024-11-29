/**                                                                       @about
@targ: TSInterfaceHeritage interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceHeritage interface
**Signature:**

```typescript
export interface TSInterfaceHeritage extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSInterfaceHeritage |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSInterfaceHeritage = createNewRule({
  id: 'ts-interface-heritage',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSInterfaceHeritage(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSInterfaceHeritage;
