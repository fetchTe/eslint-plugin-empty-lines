/**                                                                       @about
@targ: RestElement interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** RestElement interface
**Signature:**

```typescript
export interface RestElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| argument       |           | DestructuringPattern           |             |
| decorators     |           | Decorator                      |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.RestElement     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |
| value          |           | AssignmentPattern \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleRestElement = createNewRule({
  id: 'rest-element',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    RestElement(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleRestElement;
