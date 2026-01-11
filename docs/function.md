<!-- AUTO GENERATED via src/rule-function.ts -->
## `function`

#### Description
This rule limits the number of consecutive empty lines allowed within `FunctionDeclaration`, `FunctionExpression` and `ArrowFunctionExpression`.Note, targets the [`block-statement`](./rule-block-statement.ts) (body) of [`function-declaration`](./rule-function-declaration.ts), [`function-expression`](./rule-function-expression.ts), and [`arrow-function-expression`](./rule-arrow-function-expression.ts) and can/should be used with both the [`function-parameters`](./rule-function-parameters.ts) and `return` rules.

> alts: [`/arrow-function-expression`](./docs/arrow-function-expression.md), [`/function-expression`](./docs/function-expression.md), [`/function-declaration`](./docs/function-declaration.md)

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
/* eslint empty-newlines/function: ["warn", [{"max":1}]] */
function funkyFunction() {
  const groovyVar = 1;
  const radArray = [
  'ArrayExpression in BlockStatement',

  true,
];

  return groovyVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0}]] */
function righteousFunk() {
  let jamminVar = 1;
  for (let i = 0; i < 10; i++) {
    ++jamminVar;
    const inAFunk = (icount) => {
      return icount + i;
    }
    jamminVar = inAFunk(i);
  }
  return jamminVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0,"inline":"\n  // yo, tom, clean up your damn code\n  "}]] */
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');
  // yo, tom, clean up your damn code
  return res;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function: ["warn", [{"max":1}]] */
function funkyFunction() {
  const groovyVar = 1;
  const radArray = [
  'ArrayExpression in BlockStatement',


  true,
];


  return groovyVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0}]] */
function righteousFunk() {
  let jamminVar = 1;


  for (let i = 0; i < 10; i++) {
    ++jamminVar;
    const inAFunk = (icount) => {


      return icount + i;

    }


    jamminVar = inAFunk(i);
  }

  return jamminVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0,"inline":"\n  // yo, tom, clean up your damn code\n  "}]] */
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');


  return res;
}
```




### ArrowFunctionExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** ArrowFunctionExpression interface
**Signature:**

```typescript
export interface ArrowFunctionExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description |
| -------------- | --------- | --------------------------------------- | ----------- |
| async          |           | boolean                                 |             |
| body           |           | BlockStatement \| Expression            |             |
| expression     |           | boolean                                 |             |
| generator      |           | boolean                                 |             |
| id             |           | `null`                                    |             |
| params         |           | Parameter                               |             |
| returnType     |           | TSTypeAnnotation \| `undefined`           |             |
| type           |           | AST_NODE_TYPES.ArrowFunctionExpression  |             |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` |             |



###  FunctionExpression - AST Spec Signature (typescript-eslint)
#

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



###  FunctionDeclaration - AST Spec Signature (typescript-eslint)
#

**Full Name:** FunctionDeclaration type
**Signature:**

```typescript
export type FunctionDeclaration = FunctionDeclarationWithName | FunctionDeclarationWithOptionalName;
```

<br/><br/><br/>