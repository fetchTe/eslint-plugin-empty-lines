/**                                                                       @about
@targ: TSTypeParameterInstantiation interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameterInstantiation interface
**Signature:**

```typescript
export interface TSTypeParameterInstantiation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                        | Description |
| -------- | --------- | ------------------------------------------- | ----------- |
| params   |           | TypeNode                                    |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterInstantiation |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSTypeParameterInstantiation = createNewRule({
  id: 'ts-type-parameter-instantiation',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSTypeParameterInstantiation(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSTypeParameterInstantiation;
