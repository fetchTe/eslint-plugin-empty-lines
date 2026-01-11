<!-- AUTO GENERATED via src/untested/rule-labeled-statement.ts -->
## `labeled-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `LabeledStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
LabeledStatement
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

**Full Name:** LabeledStatement interface
**Signature:**

```typescript
export interface LabeledStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| label    |           | Identifier                      |             |
| type     |           | AST_NODE_TYPES.LabeledStatement |             |

<br/><br/><br/>