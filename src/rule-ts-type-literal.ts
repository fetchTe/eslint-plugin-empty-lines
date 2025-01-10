/**                                                                       @about
@alias: [ts-type]
@targ: TSTypeLiteral interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeLiteral interface
**Signature:**

```typescript
export interface TSTypeLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| members  |           | TypeElement                  |             |
| type     |           | AST_NODE_TYPES.TSTypeLiteral |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from './rule';

const ruleTSTypeLiteral = createNewRule({
  id: 'ts-type-literal',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeLiteral(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeLiteral;
