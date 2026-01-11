<!-- AUTO GENERATED via src/rule-jsx-element.ts -->
## `jsx-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXElement`.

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
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-element: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>
    <h1>{props.title}</h1>
  </div>
};

/* eslint empty-newlines/jsx-element: ["warn", [{"max":1}]] */
function CustomMyJsx() {
  return (
    <Custom>

      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-element: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>

    <h1>{props.title}</h1>

  </div>
};

/* eslint empty-newlines/jsx-element: ["warn", [{"max":1}]] */
function CustomMyJsx() {
  return (
    <Custom>


      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
```

#### AST Spec Signature (typescript-eslint)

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

<br/><br/><br/>