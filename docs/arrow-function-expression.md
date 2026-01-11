<!-- AUTO GENERATED via src/rule-arrow-function-expression.ts -->
## `arrow-function-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrowFunctionExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrowFunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0}]] */
// ArrowFunctionExpression targets the entire expression
  // unlike the /function rule which only targets the BlockStatement
  const arrow = () => ([
    1,
    2,
    3
  ]);

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":1}]] */
const arrow = () => {
  const pharaoh = 1;

  return pharaoh;
}

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const marrow = () => {
  const arrow = 1;
  return arrow;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0}]] */
// ArrowFunctionExpression targets the entire expression
  // unlike the /function rule which only targets the BlockStatement
  const arrow = () => ([
    1,


    2,

    3
  ]);

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":1}]] */
const arrow = () => {
  const pharaoh = 1;


  return pharaoh;
}

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const marrow = () => {
  const arrow = 1;
  
  return arrow;
}
```

#### AST Spec Signature (typescript-eslint)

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

<br/><br/><br/>