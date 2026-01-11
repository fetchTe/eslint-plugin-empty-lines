<!-- AUTO GENERATED via src/rule-object-expression.ts -->
## `object-expression`

> alias: [`/object`](./docs/object.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,

  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,
  b: 2,
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,


  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,


  b: 2,
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectExpression interface
**Signature:**

```typescript
export interface ObjectExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description |
| ---------- | --------- | ------------------------------- | ----------- |
| properties |           | ObjectLiteralElement            |             |
| type       |           | AST_NODE_TYPES.ObjectExpression |             |

<br/><br/><br/>