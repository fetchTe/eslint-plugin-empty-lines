<!-- AUTO GENERATED via src/untested/rule-update-expression.ts -->
## `update-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `UpdateExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
UpdateExpression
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

**Full Name:** UpdateExpression interface
**Signature:**

```typescript
export interface UpdateExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| operator |           | `++` \| `--`                    |             |
| type     |           | AST_NODE_TYPES.UpdateExpression |             |

<br/><br/><br/>