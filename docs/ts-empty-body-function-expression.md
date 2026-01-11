<!-- AUTO GENERATED via src/untested/rule-ts-empty-body-function-expression.ts -->
## `ts-empty-body-function-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEmptyBodyFunctionExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEmptyBodyFunctionExpression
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

**Full Name:** TSEmptyBodyFunctionExpression interface
**Signature:**

```typescript
export interface TSEmptyBodyFunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property | Modifiers | Type                                         | Description |
| -------- | --------- | -------------------------------------------- | ----------- |
| body     |           | `null`                                         |             |
| id       |           | `null`                                         |             |
| type     |           | AST_NODE_TYPES.TSEmptyBodyFunctionExpression |             |

<br/><br/><br/>