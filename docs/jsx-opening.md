<!-- AUTO GENERATED via src/rule-jsx-opening.ts -->
## `jsx-opening`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXOpeningElement` and `JSXOpeningFragment`.Note, convenience/rule - targets [`jsx-opening-element`](./rule-jsx-opening-element.ts) and [`jsx-opening-fragment`](./rule-jsx-opening-fragment.ts).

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
JSXOpeningFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <
  div
  className="yolo"
  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div

    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div


    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```




### JSXOpeningElement - AST Spec Signature (typescript-eslint)
#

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



###  JSXOpeningFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXOpeningFragment interface
**Signature:**

```typescript
export interface JSXOpeningFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXOpeningFragment |             |

<br/><br/><br/>