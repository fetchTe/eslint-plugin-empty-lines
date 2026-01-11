<!-- AUTO GENERATED via src/rule-jsx-expression-container.ts -->
## `jsx-expression-container`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXExpressionContainer`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXExpressionContainer
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0}]] */
const Obstructionist = () => (
  <div>
    {/*
    A comment is an EmptyExpression in an ExpressionContainer
     */}

    {
      // not today
      "decreed the antagonist, not today"
    }
  </div>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":1}]] */
const ExpressionError = () => (
  <>
    {
      // Commented area

      "Spacing issue"
    }
  </>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0,"inline":true}]] */
const ContainerYourExpression = () => {
  return (
    <div>
      { 'the protagonist exclaimed' }
    </div>
  );
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0}]] */
const Obstructionist = () => (
  <div>
    {/*

    A comment is an EmptyExpression in an ExpressionContainer

     */}

    {
      // not today


      "decreed the antagonist, not today"
    }
  </div>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":1}]] */
const ExpressionError = () => (
  <>
    {
      // Commented area



      "Spacing issue"
    }
  </>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0,"inline":true}]] */
const ContainerYourExpression = () => {
  return (
    <div>
      {

        'the protagonist exclaimed'

      }
    </div>
  );
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXExpressionContainer interface
**Signature:**

```typescript
export interface JSXExpressionContainer extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                  | Description |
| ---------- | --------- | ------------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression      |             |
| type       |           | AST_NODE_TYPES.JSXExpressionContainer |             |

<br/><br/><br/>