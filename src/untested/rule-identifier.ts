/**                                                                       @about
@targ: Identifier interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** Identifier interface
**Signature:**

```typescript
export interface Identifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| name           |           | string                        |             |
| optional       |           | boolean                       |             |
| type           |           | AST_NODE_TYPES.Identifier     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleIdentifier = createNewRule({
  id: 'identifier',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    Identifier(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleIdentifier;
