<!-- AUTO GENERATED via src/untested/rule-ts-unknown-keyword.ts -->
## `ts-unknown-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSUnknownKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSUnknownKeyword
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

**Full Name:** TSUnknownKeyword interface
**Signature:**

```typescript
export interface TSUnknownKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnknownKeyword |             |

<br/><br/><br/>