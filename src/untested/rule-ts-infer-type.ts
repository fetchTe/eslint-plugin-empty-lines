/**                                                                       @about
@targ: TSInferType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInferType interface
**Signature:**

```typescript
export interface TSInferType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                       | Description |
| ------------- | --------- | -------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSInferType |             |
| typeParameter |           | TSTypeParameter            |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSInferType = createNewRule({
  id: 'ts-infer-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSInferType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSInferType;
