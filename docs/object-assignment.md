<!-- AUTO GENERATED via src/rule-object-assignment.ts -->
## `object-assignment`

> alias: [`/object-pattern`](./docs/object-pattern.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,

  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {
  a,
  b,
} = obj;
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,


  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {

        a,



        b,

      } = obj;
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectPattern interface
**Signature:**

```typescript
export interface ObjectPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| optional       |           | boolean                       |             |
| properties     |           | (Property \| RestElement)     |             |
| type           |           | AST_NODE_TYPES.ObjectPattern  |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |

<br/><br/><br/>