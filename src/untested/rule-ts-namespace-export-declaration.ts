/**                                                                       @about
@targ: TSNamespaceExportDeclaration interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNamespaceExportDeclaration interface
For the following declaration:

```
export as namespace X;
```

**Signature:**

```typescript
export interface TSNamespaceExportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                        | Description                                                  |
| -------- | --------- | ------------------------------------------- | ------------------------------------------------------------ |
| id       |           | Identifier                                  | The name of the global variable that's exported as namespace |
| type     |           | AST_NODE_TYPES.TSNamespaceExportDeclaration |                                                              |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSNamespaceExportDeclaration = createNewRule({
  id: 'ts-namespace-export-declaration',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSNamespaceExportDeclaration(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSNamespaceExportDeclaration;
