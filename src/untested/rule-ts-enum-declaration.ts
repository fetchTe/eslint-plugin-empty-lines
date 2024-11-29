/**                                                                       @about
@targ: TSEnumDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumDeclaration interface
**Signature:**

```typescript
export interface TSEnumDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description                          |
| -------- | --------- | -------------------------------- | ------------------------------------ |
| body     |           | TSEnumBody                       | The body of the enum.                |
| const    |           | boolean                          | Whether this is a `const` enum.    |
| declare  |           | boolean                          | Whether this is a `declare`d enum. |
| id       |           | Identifier                       | The enum name.                       |
| members  |           | TSEnumMember                     | The enum members.                    |
| type     |           | AST_NODE_TYPES.TSEnumDeclaration |                                      |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSEnumDeclaration = createNewRule({
  id: 'ts-enum-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSEnumDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSEnumDeclaration;
