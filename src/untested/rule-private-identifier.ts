/**                                                                       @about
@targ: PrivateIdentifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** PrivateIdentifier interface
**Signature:**

```typescript
export interface PrivateIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | string                           |             |
| type     |           | AST_NODE_TYPES.PrivateIdentifier |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const rulePrivateIdentifier = createNewRule({
  id: 'private-identifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    PrivateIdentifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default rulePrivateIdentifier;
