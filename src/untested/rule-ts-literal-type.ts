/**                                                                       @about
@targ: TSLiteralType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSLiteralType interface
**Signature:**

```typescript
export interface TSLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description      |  |
| -------- | --------- | ------------------------------------ | ---------------- |  |
| literal  |           | LiteralExpression \| UnaryExpression | UpdateExpression |  |
| type     |           | AST_NODE_TYPES.TSLiteralType         |                  |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSLiteralType = createNewRule({
  id: 'ts-literal-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSLiteralType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSLiteralType;
