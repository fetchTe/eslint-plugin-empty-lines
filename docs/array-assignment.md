<!-- AUTO GENERATED via src/rule-array-assignment.ts -->
## `array-assignment`

> alias: [`/array-pattern`](./docs/array-pattern.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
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

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,

  b,

  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([ solar, lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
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

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,


  b,



  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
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

**Full Name:** ArrayPattern interface
**Signature:**

```typescript
export interface ArrayPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| decorators     |           | Decorator                      |             |
| elements       |           | (DestructuringPattern \| `null`) |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.ArrayPattern    |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |

<br/><br/><br/>