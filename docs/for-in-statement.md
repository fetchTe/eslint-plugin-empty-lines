<!-- AUTO GENERATED via src/rule-for-in-statement.ts -->
## `for-in-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForInStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForInStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {

      console.log(item[i]);
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {


      console.log(item[i]);
    }
  }
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ForInStatement interface
**Signature:**

```typescript
export interface ForInStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| left     |           | ForInitialiser                |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForInStatement |             |

<br/><br/><br/>