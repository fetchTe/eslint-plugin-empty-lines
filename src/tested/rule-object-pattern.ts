/**                                                                       @about
@targ: ObjectPattern interface
@tbit: otherwise known as an object assignment `const {a,z} = obj`
@alias: [object-assignment]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectPattern interface
**Signature:**

```typescript
export interface ObjectPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| optional       |           | boolean                       |             |
| properties     |           | (Property \| RestElement)     |             |
| type           |           | AST_NODE_TYPES.ObjectPattern  |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleObjectPattern = createNewRule({
  id: 'object-pattern',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ObjectPattern(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleObjectPattern;
