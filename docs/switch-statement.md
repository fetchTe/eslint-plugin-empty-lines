<!-- AUTO GENERATED via src/rule-switch-statement.ts -->
## `switch-statement`

> alias: [`/switch`](./docs/switch.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `SwitchStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SwitchStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:

      break;
    case 2:
      break;

    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:
      break;
    case 2:
      break;
    default:
      break;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:


      break;
    case 2:
      break;


    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:

      break;
    case 2:

      break;

    default:
      break;
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchStatement interface
**Signature:**

```typescript
export interface SwitchStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                           | Description |
| ------------ | --------- | ------------------------------ | ----------- |
| cases        |           | SwitchCase                     |             |
| discriminant |           | Expression                     |             |
| type         |           | AST_NODE_TYPES.SwitchStatement |             |

<br/><br/><br/>