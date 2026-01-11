<!-- AUTO GENERATED via src/untested/rule-continue-statement.ts -->
## `continue-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ContinueStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ContinueStatement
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

**Full Name:** ContinueStatement interface
**Signature:**

```typescript
export interface ContinueStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| label    |           | Identifier \| `null`               |             |
| type     |           | AST_NODE_TYPES.ContinueStatement |             |

<br/><br/><br/>