/**                                                                       @about
@targ: TSExternalModuleReference interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExternalModuleReference interface
**Signature:**

```typescript
export interface TSExternalModuleReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                     | Description |
| ---------- | --------- | ---------------------------------------- | ----------- |
| expression |           | StringLiteral                            |             |
| type       |           | AST_NODE_TYPES.TSExternalModuleReference |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSExternalModuleReference = createNewRule({
  id: 'ts-external-module-reference',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSExternalModuleReference(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSExternalModuleReference;
