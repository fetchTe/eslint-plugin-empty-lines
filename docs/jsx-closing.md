<!-- AUTO GENERATED via src/rule-jsx-closing.ts -->
## `jsx-closing`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXClosingElement` and `JSXClosingFragment`.Note, convenience/rule - targets [`jsx-closing-element`](./rule-jsx-closing-element.ts) and [`jsx-closing-fragment`](./rule-jsx-closing-fragment.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXClosingElement
JSXClosingFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div>)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3< /h1>

  </div >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div



  >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3<




    /h1>

  </div

  >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );
```




### JSXClosingElement - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXClosingElement interface
**Signature:**

```typescript
export interface JSXClosingElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | JSXTagNameExpression             |             |
| type     |           | AST_NODE_TYPES.JSXClosingElement |             |



###  JSXClosingFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXClosingFragment interface
**Signature:**

```typescript
export interface JSXClosingFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXClosingFragment |             |

<br/><br/><br/>