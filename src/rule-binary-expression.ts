/**                                                                       @about
@targ: BinaryExpression interface
@tbit: the maths (`+`, `-`, `\`, `*`)
@alt: [Binary]
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** BinaryExpression interface
**Signature:**

```typescript
export interface BinaryExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| left     |           | Expression \| PrivateIdentifier |             |
| operator |           | ValueOf<BinaryOperatorToText>   |             |
| right    |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.BinaryExpression |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleBinaryExpression = createNewRule({
  id: 'binary-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    BinaryExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleBinaryExpression;
