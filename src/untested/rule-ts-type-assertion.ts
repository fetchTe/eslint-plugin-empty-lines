/**                                                                       @about
@targ: TSTypeAssertion interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAssertion interface
**Signature:**

```typescript
export interface TSTypeAssertion extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| expression     |           | Expression                     |             |
| type           |           | AST_NODE_TYPES.TSTypeAssertion |             |
| typeAnnotation |           | TypeNode                       |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeAssertion = createNewRule({
  id: 'ts-type-assertion',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeAssertion(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeAssertion;
