<!-- AUTO GENERATED via src/rule-jsx-closing-element.ts -->
## `jsx-closing-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXClosingElement`.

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
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div>)
};

/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3< /h1>

  </div >)
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div



  >)
};

/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3<




    /h1>

  </div

  >)
};
```

#### AST Spec Signature (typescript-eslint)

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

<br/><br/><br/>