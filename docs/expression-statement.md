<!-- AUTO GENERATED via src/untested/rule-expression-statement.ts -->
## `expression-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExpressionStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExpressionStatement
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

**Full Name:** ExpressionStatement interface
**Signature:**

```typescript
export interface ExpressionStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| directive  |           | string \| `undefined`                |             |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.ExpressionStatement |             |

<br/><br/><br/>