<!-- AUTO GENERATED via src/rule-if-statement.ts -->
## `if-statement`

> alias: [`/if`](./docs/if.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `IfStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
IfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {

    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {
    return a + 1
  }
  return a;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** IfStatement interface
**Signature:**

```typescript
export interface IfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                       | Description |
| ---------- | --------- | -------------------------- | ----------- |
| alternate  |           | Statement \| `null`          |             |
| consequent |           | Statement                  |             |
| test       |           | Expression                 |             |
| type       |           | AST_NODE_TYPES.IfStatement |             |

<br/><br/><br/>