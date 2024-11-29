/**                                                                       @about
@targ: TSAsExpression interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAsExpression interface
**Signature:**

```typescript
export interface TSAsExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| expression     |           | Expression                    |             |
| type           |           | AST_NODE_TYPES.TSAsExpression |             |
| typeAnnotation |           | TypeNode                      |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAsExpression = createNewRule({
  id: 'ts-as-expression',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAsExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAsExpression;
