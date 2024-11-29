/**                                                                       @about
@targ: TSInterfaceBody interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceBody interface
**Signature:**

```typescript
export interface TSInterfaceBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| body     |           | TypeElement                    |             |
| type     |           | AST_NODE_TYPES.TSInterfaceBody |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSInterfaceBody = createNewRule({
  id: 'ts-interface-body',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSInterfaceBody(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSInterfaceBody;
