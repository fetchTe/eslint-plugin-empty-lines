<!-- AUTO GENERATED via src/rule-jsx-opening-element.ts -->
## `jsx-opening-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXOpeningElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXOpeningElement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <
  div
  className="yolo"
  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div

    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div


    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXOpeningElement interface
**Signature:**

```typescript
export interface JSXOpeningElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| attributes    |           | (JSXAttribute \| JSXSpreadAttribute)      |             |
| name          |           | JSXTagNameExpression                      |             |
| selfClosing   |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.JSXOpeningElement          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>