/**                                                                       @about
@targ: TSTypeQuery interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeQuery interface
**Signature:**

```typescript
export interface TSTypeQuery extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| exprName      |           | EntityName \| TSImportType                |             |
| type          |           | AST_NODE_TYPES.TSTypeQuery                |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeQuery = createNewRule({
  id: 'ts-type-query',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeQuery(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeQuery;
