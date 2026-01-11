/**                                                                       @about
@targ: TSTypeParameter interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameter interface
**Signature:**

```typescript
export interface TSTypeParameter extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| const      |           | boolean                        |             |
| constraint |           | TypeNode \| `undefined`          |             |
| default    |           | TypeNode \| `undefined`          |             |
| in         |           | boolean                        |             |
| name       |           | Identifier                     |             |
| out        |           | boolean                        |             |
| type       |           | AST_NODE_TYPES.TSTypeParameter |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeParameter = createNewRule({
  id: 'ts-type-parameter',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeParameter(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeParameter;
