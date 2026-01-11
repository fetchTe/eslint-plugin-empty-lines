<!-- AUTO GENERATED via src/rule-jsx-spread-attribute.ts -->
## `jsx-spread-attribute`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXSpreadAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXSpreadAttribute
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {

                                                                  ...handlers

}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {...handlers}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {
                                                                  ...handlers
}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":2,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {

                                                                  ...handlers

}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":true}]] */
const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
  const NotSureWhyYouWouldWriteThis = () => (
    <nav 
      { ...spreadProps }>
      Menu
    </nav>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...

                                                                  handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":2,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":true}]] */
const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
  const NotSureWhyYouWouldWriteThis = () => (
    <nav 
      {

        ...spreadProps

      }>
      Menu
    </nav>
  );
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXSpreadAttribute interface
**Signature:**

```typescript
export interface JSXSpreadAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| argument |           | Expression                        |             |
| type     |           | AST_NODE_TYPES.JSXSpreadAttribute |             |

<br/><br/><br/>