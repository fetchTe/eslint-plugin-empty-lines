<!-- AUTO GENERATED via src/untested/rule-ts-namespace-export-declaration.ts -->
## `ts-namespace-export-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNamespaceExportDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNamespaceExportDeclaration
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

<br/><br/><br/>