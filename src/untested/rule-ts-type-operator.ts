/**                                                                       @about
@targ: TSTypeOperator interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeOperator interface
**Signature:**

```typescript
export interface TSTypeOperator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |  |
| -------------- | --------- | ----------------------------- | ----------- |  |
| operator       |           | 'keyof' \| 'readonly'         | 'unique'    |  |
| type           |           | AST_NODE_TYPES.TSTypeOperator |             |  |
| typeAnnotation |           | TypeNode \| undefined         |             |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeOperator = createNewRule({
  id: 'ts-type-operator',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeOperator(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeOperator;
