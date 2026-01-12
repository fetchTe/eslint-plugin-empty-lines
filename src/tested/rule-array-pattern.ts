/**                                                                       @about
@targ: ArrayPattern interface
@tbit: otherwise known as an array assignment `const [a, b, c] = array;`
@alias: [array-assignment]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayPattern interface
**Signature:**

```typescript
export interface ArrayPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| decorators     |           | Decorator                      |             |
| elements       |           | (DestructuringPattern \| `null`) |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.ArrayPattern    |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleArrayPattern = createNewRule({
  id: 'array-pattern',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ArrayPattern(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleArrayPattern;
