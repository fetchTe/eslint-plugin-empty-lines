<!-- AUTO GENERATED via src/untested/rule-unary-expression.ts -->
## `unary-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `UnaryExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
UnaryExpression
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

**Full Name:** UnaryExpression interface
**Signature:**

```typescript
export interface UnaryExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                           | Description |     |          |          |        |
| -------- | --------- | ------------------------------ | ----------- | --- | -------- | -------- | ------ |
| operator |           | `!` \| `+`                     | `\~`        | `-` | `delete` | `typeof` | `void` |
| type     |           | AST_NODE_TYPES.UnaryExpression |             |     |          |          |        |

<br/><br/><br/>