<!-- AUTO GENERATED via src/untested/rule-export-all-declaration.ts -->
## `export-all-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportAllDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportAllDeclaration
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

**Full Name:** ExportAllDeclaration interface
**Signature:**

```typescript
export interface ExportAllDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                | Description                                                                  |
| ---------- | --------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                     | The assertions declared for the export.                                      |
| attributes |           | ImportAttribute                     | The attributes declared for the export.                                      |
| exported   |           | Identifier \| `null`                  | The name for the exported items (`as X`). ``null`` if no name is assigned. |
| exportKind |           | ExportKind                          | The kind of the export.                                                      |
| source     |           | StringLiteral                       | The source module being exported from.                                       |
| type       |           | AST_NODE_TYPES.ExportAllDeclaration |                                                                              |

<br/><br/><br/>