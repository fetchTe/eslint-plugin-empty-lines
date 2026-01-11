<!-- AUTO GENERATED via src/rule-jsx-opening-fragment.ts -->
## `jsx-opening-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXOpeningFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXOpeningFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <
    >This should be cleaned up.</

    >
  </div

  >
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <

    >
    <p className="over-spaced">Too much breathing room here.</p>
  </>
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0,"inline":""}]] */
const SpacingNightmareInlineSoft = () =>
  (
    <>

      <>
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":-1,"inline":""}]] */
const SpacingNightmareInlineHard = () =>
  (
    <>

      <>
        <>
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <

    >This should be cleaned up.</

    >
  </div

  >
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <


    >
    <p className="over-spaced">Too much breathing room here.</p>
  </>
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0,"inline":""}]] */
const SpacingNightmareInlineSoft = () =>
  (
    <

    >

      <


        >
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":-1,"inline":""}]] */
const SpacingNightmareInlineHard = () =>
  (
    <

    >

      <


        >
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );
```

#### AST Spec Signature (typescript-eslint)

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