<!-- AUTO GENERATED via src/untested/rule-yield-expression.ts -->
## `yield-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `YieldExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
YieldExpression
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

**Full Name:** YieldExpression interface
**Signature:**

```typescript
export interface YieldExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `undefined`        |             |
| delegate |           | boolean                        |             |
| type     |           | AST_NODE_TYPES.YieldExpression |             |

<br/><br/><br/>