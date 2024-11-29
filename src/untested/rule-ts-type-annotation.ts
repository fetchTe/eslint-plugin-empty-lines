/**                                                                       @about
@targ: TSTypeAnnotation interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAnnotation interface
**Signature:**

```typescript
export interface TSTypeAnnotation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSTypeAnnotation |             |
| typeAnnotation |           | TypeNode                        |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeAnnotation = createNewRule({
  id: 'ts-type-annotation',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeAnnotation(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeAnnotation;
