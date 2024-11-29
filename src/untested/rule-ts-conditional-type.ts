/**                                                                       @about
@targ: TSConditionalType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConditionalType interface
**Signature:**

```typescript
export interface TSConditionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                             | Description |
| ----------- | --------- | -------------------------------- | ----------- |
| checkType   |           | TypeNode                         |             |
| extendsType |           | TypeNode                         |             |
| falseType   |           | TypeNode                         |             |
| trueType    |           | TypeNode                         |             |
| type        |           | AST_NODE_TYPES.TSConditionalType |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSConditionalType = createNewRule({
  id: 'ts-conditional-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSConditionalType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSConditionalType;
