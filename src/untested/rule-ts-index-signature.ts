/**                                                                       @about
@targ: TSIndexSignature interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIndexSignature interface
**Signature:**

```typescript
export interface TSIndexSignature extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| accessibility  |           | Accessibility \| `undefined`      |             |
| parameters     |           | Parameter                       |             |
| readonly       |           | boolean                         |             |
| static         |           | boolean                         |             |
| type           |           | AST_NODE_TYPES.TSIndexSignature |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`   |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSIndexSignature = createNewRule({
  id: 'ts-index-signature',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSIndexSignature(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSIndexSignature;
