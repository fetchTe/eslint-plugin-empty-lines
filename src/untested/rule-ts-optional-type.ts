/**                                                                       @about
@targ: TSOptionalType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSOptionalType interface
**Signature:**

```typescript
export interface TSOptionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSOptionalType |             |
| typeAnnotation |           | TypeNode                      |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSOptionalType = createNewRule({
  id: 'ts-optional-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSOptionalType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSOptionalType;
