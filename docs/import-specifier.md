<!-- AUTO GENERATED via src/untested/rule-import-specifier.ts -->
## `import-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportSpecifier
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

**Full Name:** ImportSpecifier interface
**Signature:**

```typescript
export interface ImportSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| imported   |           | Identifier \| StringLiteral    |             |
| importKind |           | ImportKind                     |             |
| local      |           | Identifier                     |             |
| type       |           | AST_NODE_TYPES.ImportSpecifier |             |

<br/><br/><br/>