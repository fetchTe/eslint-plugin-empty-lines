<!-- AUTO GENERATED via src/rule-for-of-statement.ts -->
## `for-of-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForOfStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForOfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1}]] */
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

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function test() {
  const iterable = [1, 2, 3];
  for (const value of iterable) {
    console.log(value);
    
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1}]] */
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

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function test() {
  const iterable = [1, 2, 3];
  for (const value of iterable) {
    console.log(value);
    
    

  }
}
```

#### AST Spec Signature (typescript-eslint)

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

<br/><br/><br/>