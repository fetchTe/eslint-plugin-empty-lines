/**                                                                       @about
@targ: TSImportType interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSImportType interface
**Signature:**

```typescript
export interface TSImportType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                 | Description |
| ------------- | --------- | ------------------------------------ | ----------- |
| argument      |           | TypeNode                             |             |
| qualifier     |           | EntityName \| `null`                   |             |
| type          |           | AST_NODE_TYPES.TSImportType          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `null` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSImportType = createNewRule({
  id: 'ts-import-type',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSImportType(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSImportType;
