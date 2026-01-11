<!-- AUTO GENERATED via src/untested/rule-ts-export-keyword.ts -->
## `ts-export-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExportKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExportKeyword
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

**Full Name:** TSExportKeyword interface
**Signature:**

```typescript
export interface TSExportKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSExportKeyword |             |

<br/><br/><br/>