<!-- AUTO GENERATED via src/rule-function-expression.ts -->
## `function-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `FunctionExpression`.

> alts: [`/function`](./docs/function.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-expression: ["warn", [{"max":0}]] */
const factorial = function computeFactorial(n) {
  if (n <= 1)
      return 1;
  return n * computeFactorial(n - 1);
};

/* eslint empty-newlines/function-expression: ["warn", [{"max":1}]] */
(function() {

  const message = "Im IIFE about this function";

  console.log(message);

})();
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-expression: ["warn", [{"max":0}]] */
const factorial = function computeFactorial(n) {
  if (n <= 1)

      return 1;

  return n * computeFactorial(n - 1);
};

/* eslint empty-newlines/function-expression: ["warn", [{"max":1}]] */
(function() {


  const message = "Im IIFE about this function";


  console.log(message);


})();
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionExpression interface
**Signature:**

```typescript
export interface FunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| body       |           | BlockStatement                    |             |
| expression |           | `false`                             |             |
| type       |           | AST_NODE_TYPES.FunctionExpression |             |

<br/><br/><br/>