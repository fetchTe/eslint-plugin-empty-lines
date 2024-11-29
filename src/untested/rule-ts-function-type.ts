/**                                                                       @about
@targ: TSFunctionType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSFunctionType interface
**Signature:**

```typescript
export interface TSFunctionType extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSFunctionType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSFunctionType = createNewRule({
  id: 'ts-function-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSFunctionType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSFunctionType;
