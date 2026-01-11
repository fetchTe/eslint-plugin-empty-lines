<!-- AUTO GENERATED via src/untested/rule-ts-non-null-expression.ts -->
## `ts-non-null-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNonNullExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNonNullExpression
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

**Full Name:** TSNonNullExpression interface
**Signature:**

```typescript
export interface TSNonNullExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.TSNonNullExpression |             |

<br/><br/><br/>