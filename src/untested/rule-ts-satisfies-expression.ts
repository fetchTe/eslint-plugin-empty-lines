/**                                                                       @about
@targ: TSSatisfiesExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSSatisfiesExpression interface
**Signature:**

```typescript
export interface TSSatisfiesExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                 | Description |
| -------------- | --------- | ------------------------------------ | ----------- |
| expression     |           | Expression                           |             |
| type           |           | AST_NODE_TYPES.TSSatisfiesExpression |             |
| typeAnnotation |           | TypeNode                             |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSSatisfiesExpression = createNewRule({
  id: 'ts-satisfies-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSSatisfiesExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSSatisfiesExpression;
