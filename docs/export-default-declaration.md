<!-- AUTO GENERATED via src/untested/rule-export-default-declaration.ts -->
## `export-default-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportDefaultDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportDefaultDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportDefaultDeclaration interface
**Signature:**

```typescript
export interface ExportDefaultDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                                    | Description                                                   |
| ----------- | --------- | --------------------------------------- | ------------------------------------------------------------- |
| declaration |           | DefaultExportDeclarations               | The declaration being exported.                               |
| exportKind  |           | 'value'                                 | The kind of the export. Always 'value' for default exports. |
| type        |           | AST_NODE_TYPES.ExportDefaultDeclaration |                                                               |

<br/><br/><br/>