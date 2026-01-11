/**                                                                       @about
@targ: AssignmentPattern interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** AssignmentPattern interface
**Signature:**

```typescript
export interface AssignmentPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                             | Description |
| -------------- | --------- | -------------------------------- | ----------- |
| decorators     |           | Decorator                        |             |
| left           |           | BindingName                      |             |
| optional       |           | boolean                          |             |
| right          |           | Expression                       |             |
| type           |           | AST_NODE_TYPES.AssignmentPattern |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`    |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleAssignmentPattern = createNewRule({
  id: 'assignment-pattern',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    AssignmentPattern(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleAssignmentPattern;
