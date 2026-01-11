<!-- AUTO GENERATED via src/rule-for-statement.ts -->
## `for-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForStatement`.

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
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)

      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))

        console.log(loop);
      }
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)


      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))


        console.log(loop);
      }
    }
  }
};
```

#### AST Spec Signature (typescript-eslint)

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

<br/><br/><br/>