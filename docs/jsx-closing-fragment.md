<!-- AUTO GENERATED via src/rule-jsx-closing-fragment.ts -->
## `jsx-closing-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXClosingFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXClosingFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":""}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":""}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

  />
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );
```

#### AST Spec Signature (typescript-eslint)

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