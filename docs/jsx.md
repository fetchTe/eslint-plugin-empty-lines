<!-- AUTO GENERATED via src/rule-jsx.ts -->
## `jsx`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXElement` and `JSXFragment`.Note, convenience/rule - targets [`jsx-element`](./rule-jsx-element.ts) and [`jsx-fragment`](./rule-jsx-fragment.ts).

> alts: [`/jsx-element`](./docs/jsx-element.md), [`/jsx-fragment`](./docs/jsx-fragment.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXElement
JSXFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>
    <h1>{props.title}</h1>
  </div>
};

/* eslint empty-newlines/jsx: ["warn", [{"max":1}]] */
function ButFragMeWhy() {
  return (
    <>

      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>

    <h1>{props.title}</h1>

  </div>
};

/* eslint empty-newlines/jsx: ["warn", [{"max":1}]] */
function ButFragMeWhy() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```




### JSXElement - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXElement interface
**Signature:**

```typescript
export interface JSXElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| children       |           | JSXChild                  |             |
| closingElement |           | JSXClosingElement \| `null` |             |
| openingElement |           | JSXOpeningElement         |             |
| type           |           | AST_NODE_TYPES.JSXElement |             |



###  JSXFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXFragment interface
**Signature:**

```typescript
export interface JSXFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property        | Modifiers | Type                       | Description |
| --------------- | --------- | -------------------------- | ----------- |
| children        |           | JSXChild                   |             |
| closingFragment |           | JSXClosingFragment         |             |
| openingFragment |           | JSXOpeningFragment         |             |
| type            |           | AST_NODE_TYPES.JSXFragment |             |

<br/><br/><br/>