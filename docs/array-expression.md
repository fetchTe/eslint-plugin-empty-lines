<!-- AUTO GENERATED via src/rule-array-expression.ts -->
## `array-expression`

> alias: [`/array`](./docs/array.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',
  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,

  2, [
    1,
    2,

    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun', 'moon', 'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,


  2, [
    1,
    2,


    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayExpression interface
**Signature:**

```typescript
export interface ArrayExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |                                                                          |
| -------- | --------- | ------------------------------ | ----------- | ------------------------------------------------------------------------ |
| elements |           | Expression \| SpreadElement    | `null`        | an element will be `null` in the case of a sparse array: `[1, ,3]` |
| type     |           | AST_NODE_TYPES.ArrayExpression |             |                                                                          |

<br/><br/><br/>