<!-- AUTO GENERATED via src/untested/rule-ts-export-assignment.ts -->
## `ts-export-assignment`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExportAssignment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExportAssignment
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

<br/><br/><br/>