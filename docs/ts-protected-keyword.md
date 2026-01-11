<!-- AUTO GENERATED via src/untested/rule-ts-protected-keyword.ts -->
## `ts-protected-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSProtectedKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSProtectedKeyword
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

**Full Name:** TSProtectedKeyword interface
**Signature:**

```typescript
export interface TSProtectedKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSProtectedKeyword |             |

<br/><br/><br/>