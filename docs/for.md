<!-- AUTO GENERATED via src/rule-for.ts -->
## `for`

#### Description
This rule limits the number of consecutive empty lines allowed within `ForStatement`, `ForInStatement` and `ForOfStatement`.Note, convenience/rule - targets [`for-statement`](./rule-for-statement.ts),[`for-in-statement`](./rule-for-in-statement.ts), and [`for-of-statement`](./rule-for-of-statement.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForStatement
ForInStatement
ForOfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)

    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))

      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))

        console.log(loop);
      }
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))


      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))


        console.log(loop);
      }
    }
  }
};
```




### ForStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** ForStatement interface
**Signature:**

```typescript
export interface ForStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | Statement                    |             |
| init     |           | Expression \| ForInitialiser | `null`        |
| test     |           | Expression \| `null`           |             |
| type     |           | AST_NODE_TYPES.ForStatement  |             |
| update   |           | Expression \| `null`           |             |



###  ForOfStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** ForOfStatement interface
**Signature:**

```typescript
export interface ForOfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| await    |           | boolean                       |             |
| body     |           | Statement                     |             |
| left     |           | ForOfInitialiser              |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForOfStatement |             |



###  ForInStatement - AST Spec Signature (typescript-eslint)
#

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