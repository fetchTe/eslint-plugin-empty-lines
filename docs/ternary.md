<!-- AUTO GENERATED via src/rule-ternary.ts -->
## `ternary`

> alias: [`/conditional-expression`](./docs/conditional-expression.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ConditionalExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ConditionalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?

    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition
    ? righteousValue1
    : dynomiteValue2;
  return jamminResult;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?



    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition


    ? righteousValue1



    : dynomiteValue2;
  return jamminResult;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ConditionalExpression interface
**Signature:**

```typescript
export interface ConditionalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                 | Description |
| ---------- | --------- | ------------------------------------ | ----------- |
| alternate  |           | Expression                           |             |
| consequent |           | Expression                           |             |
| test       |           | Expression                           |             |
| type       |           | AST_NODE_TYPES.ConditionalExpression |             |

<br/><br/><br/>