<!-- AUTO GENERATED via src/untested/rule-chain-expression.ts -->
## `chain-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ChainExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ChainExpression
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

**Full Name:** ChainExpression interface
**Signature:**

```typescript
export interface ChainExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| expression |           | ChainElement                   |             |
| type       |           | AST_NODE_TYPES.ChainExpression |             |

<br/><br/><br/>