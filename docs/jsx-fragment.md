<!-- AUTO GENERATED via src/rule-jsx-fragment.ts -->
## `jsx-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":0}]] */
const JsxMyFragment = (props) => {
  return <>
    <h1>{props.title}</h1>
  </>
};

/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":1}]] */
function Fraggin() {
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
/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":0}]] */
const JsxMyFragment = (props) => {
  return <>

    <h1>{props.title}</h1>

  </>
};

/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":1}]] */
function Fraggin() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```

#### AST Spec Signature (typescript-eslint)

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