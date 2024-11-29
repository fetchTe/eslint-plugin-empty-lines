/**                                                                       @about
@targ: TSExportAssignment interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExportAssignment interface
**Signature:**

```typescript
export interface TSExportAssignment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| expression |           | Expression                        |             |
| type       |           | AST_NODE_TYPES.TSExportAssignment |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSExportAssignment = createNewRule({
  id: 'ts-export-assignment',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSExportAssignment(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSExportAssignment;
