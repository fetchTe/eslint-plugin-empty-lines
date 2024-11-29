/**                                                                       @about
@targ: ObjectExpression interface
@tbit: the proper/fancy name for an object `{dine: 1}`
@alias: [Object]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectExpression interface
**Signature:**

```typescript
export interface ObjectExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description |
| ---------- | --------- | ------------------------------- | ----------- |
| properties |           | ObjectLiteralElement            |             |
| type       |           | AST_NODE_TYPES.ObjectExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleObjectExpression = createNewRule({
  id: 'object-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    ObjectExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleObjectExpression;
