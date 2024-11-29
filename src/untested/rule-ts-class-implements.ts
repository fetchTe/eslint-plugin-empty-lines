/**                                                                       @about
@targ: TSClassImplements interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSClassImplements interface
**Signature:**

```typescript
export interface TSClassImplements extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSClassImplements |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSClassImplements = createNewRule({
  id: 'ts-class-implements',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSClassImplements(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSClassImplements;
