/**                                                                       @about
@targ: ArrayExpression interface
@alias: [array]
@tbit: the proper/fancy name for an array `['wine']`
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayExpression interface
**Signature:**

```typescript
export interface ArrayExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |                                                                          |
| -------- | --------- | ------------------------------ | ----------- | ------------------------------------------------------------------------ |
| elements |           | (Expression \| SpreadElement   | null)       | an element will be `null` in the case of a sparse array: `\[1, ,3\]` |
| type     |           | AST_NODE_TYPES.ArrayExpression |             |                                                                          |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleArrayExpression = createNewRule({
  id: 'array-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ArrayExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleArrayExpression;
