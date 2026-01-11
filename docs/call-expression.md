<!-- AUTO GENERATED via src/rule-call-expression.ts -->
## `call-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `CallExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
CallExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/call-expression: ["warn", [{"max":0}]] */
const tofu = (i) => i + '. so kool.';
  tofu(
    'this is a call expression'
  );

/* eslint empty-newlines/call-expression: ["warn", [{"max":1}]] */
const words = ['hello', 'world'];
  const expressionInOneCall = words.map(word => (
    word.split('').reverse().join('')

  ));

/* eslint empty-newlines/call-expression: ["warn", [{"max":0,"inline":true}]] */
const addin = (a, b) => a + b;

const sumin = addin(5, 3);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/call-expression: ["warn", [{"max":0}]] */
const tofu = (i) => i + '. so kool.';
  tofu(

    'this is a call expression'

  );

/* eslint empty-newlines/call-expression: ["warn", [{"max":1}]] */
const words = ['hello', 'world'];
  const expressionInOneCall = words.map(word => (
    word.split('').reverse().join('')


  ));

/* eslint empty-newlines/call-expression: ["warn", [{"max":0,"inline":true}]] */
const addin = (a, b) => a + b;

const sumin = addin(5,

3);
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** CallExpression interface
**Signature:**

```typescript
export interface CallExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| optional      |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.CallExpression             |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>