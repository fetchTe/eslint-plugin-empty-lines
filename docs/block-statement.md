<!-- AUTO GENERATED via src/untested/rule-block-statement.ts -->
## `block-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `BlockStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
BlockStatement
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

**Full Name:** BlockStatement interface
**Signature:**

```typescript
export interface BlockStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| type     |           | AST_NODE_TYPES.BlockStatement |             |

<br/><br/><br/>