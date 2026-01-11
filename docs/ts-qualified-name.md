<!-- AUTO GENERATED via src/untested/rule-ts-qualified-name.ts -->
## `ts-qualified-name`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSQualifiedName`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSQualifiedName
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

**Full Name:** TSQualifiedName interface
**Signature:**

```typescript
export interface TSQualifiedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| left     |           | EntityName                     |             |
| right    |           | Identifier                     |             |
| type     |           | AST_NODE_TYPES.TSQualifiedName |             |

<br/><br/><br/>