<!-- AUTO GENERATED via src/untested/rule-ts-indexed-access-type.ts -->
## `ts-indexed-access-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIndexedAccessType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIndexedAccessType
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

**Full Name:** TSIndexedAccessType interface
**Signature:**

```typescript
export interface TSIndexedAccessType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| indexType  |           | TypeNode                           |             |
| objectType |           | TypeNode                           |             |
| type       |           | AST_NODE_TYPES.TSIndexedAccessType |             |

<br/><br/><br/>