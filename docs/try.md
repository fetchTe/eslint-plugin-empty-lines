<!-- AUTO GENERATED via src/rule-try.ts -->
## `try`

> alias: [`/try-statement`](./docs/try-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TryStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TryStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;

    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;
    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;


    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;


    return a;

  } catch (error) {

    console.error("Error:", error);
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TryStatement interface
**Signature:**

```typescript
export interface TryStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                        | Description |
| --------- | --------- | --------------------------- | ----------- |
| block     |           | BlockStatement              |             |
| finalizer |           | BlockStatement \| `null`      |             |
| handler   |           | CatchClause \| `null`         |             |
| type      |           | AST_NODE_TYPES.TryStatement |             |

<br/><br/><br/>