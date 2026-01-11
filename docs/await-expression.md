<!-- AUTO GENERATED via src/untested/rule-await-expression.ts -->
## `await-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AwaitExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AwaitExpression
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

**Full Name:** AwaitExpression interface
**Signature:**

```typescript
export interface AwaitExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression                     |             |
| type     |           | AST_NODE_TYPES.AwaitExpression |             |

<br/><br/><br/>