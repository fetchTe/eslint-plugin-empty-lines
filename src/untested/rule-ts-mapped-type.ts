/**                                                                       @about
@targ: TSMappedType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSMappedType interface
**Signature:**

```typescript
export interface TSMappedType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                        | Description |           |  |
| -------------- | --------- | --------------------------- | ----------- | --------- |  |
| constraint     |           | TypeNode                    |             |           |  |
| key            |           | Identifier                  |             |           |  |
| nameType       |           | TypeNode \| null            |             |           |  |
| optional       |           | boolean \| '+'              | '-'         | undefined |  |
| readonly       |           | boolean \| '+'              | '-'         | undefined |  |
| type           |           | AST_NODE_TYPES.TSMappedType |             |           |  |
| typeAnnotation |           | TypeNode \| undefined       |             |           |  |
| typeParameter  |           | TSTypeParameter             |             |           |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSMappedType = createNewRule({
  id: 'ts-mapped-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSMappedType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSMappedType;
