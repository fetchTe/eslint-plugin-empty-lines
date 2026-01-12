<!-- AUTO GENERATED via src/tested/rule-return.ts -->
## `return`

> alias: [`/return-statement`](./docs/return-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ReturnStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ReturnStatement
```

#### 🟢 Pass
```js
/* eslint empty-lines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({
    that: 'is',
    what: 'she',
    said: 'to me'
  })
}
```

#### 🔴 Fail
```js
/* eslint empty-lines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({

    that: 'is',

    what: 'she',

    said: 'to me'

  })
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ReturnStatement interface
**Signature:**

```typescript
export interface ReturnStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `null`             |             |
| type     |           | AST_NODE_TYPES.ReturnStatement |             |

<br/><br/><br/>