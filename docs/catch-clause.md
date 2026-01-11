<!-- AUTO GENERATED via src/untested/rule-catch-clause.ts -->
## `catch-clause`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `CatchClause`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
CatchClause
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

**Full Name:** CatchClause interface
**Signature:**

```typescript
export interface CatchClause extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | BlockStatement             |             |
| param    |           | BindingName \| `null`        |             |
| type     |           | AST_NODE_TYPES.CatchClause |             |

<br/><br/><br/>