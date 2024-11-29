/**                                                                       @about
@targ: TSConstructorType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConstructorType interface
**Signature:**

```typescript
export interface TSConstructorType extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| abstract |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TSConstructorType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSConstructorType = createNewRule({
  id: 'ts-constructor-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSConstructorType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSConstructorType;
