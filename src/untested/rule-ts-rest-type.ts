/**                                                                       @about
@targ: TSRestType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSRestType interface
**Signature:**

```typescript
export interface TSRestType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSRestType |             |
| typeAnnotation |           | TypeNode                  |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSRestType = createNewRule({
  id: 'ts-rest-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSRestType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSRestType;
