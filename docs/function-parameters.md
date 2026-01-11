<!-- AUTO GENERATED via src/rule-function-parameters.ts -->
## `function-parameters`

#### Description
This rule limits the number of consecutive empty lines allowed within `FunctionDeclaration`, `FunctionExpression` and `ArrowFunctionExpression`.Note, designed to work work in tandem with the [`function`](./rule-function.ts) rule implementation which targets the [`block-statement`](./rule-block-statement.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionDeclaration
FunctionExpression
ArrowFunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-parameters: ["warn", [{"max":0}]] */
function harem(
  baron,
  karen
) {
  const a = 1;
  return a;
}

/* eslint empty-newlines/function-parameters: ["warn", [{"max":1}]] */
const heron = (
  baron,

  karen
) => {
  const a = 1;
  return a;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-parameters: ["warn", [{"max":0}]] */
function harem(
  baron,

  karen
) {
  const a = 1;
  return a;
}

/* eslint empty-newlines/function-parameters: ["warn", [{"max":1}]] */
const heron = (
  baron,


  karen
) => {
  const a = 1;
  return a;
}
```

#### No AST Spec Signature

This is custom rule designed to work work in tandem with the [`function`](./rule-function.ts) rule
implementation which targets the [`block-statement`](./rule-block-statement.ts).

<br/><br/><br/>