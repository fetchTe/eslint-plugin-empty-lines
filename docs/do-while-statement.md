<!-- AUTO GENERATED via src/rule-do-while-statement.ts -->
## `do-while-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `DoWhileStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
DoWhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/do-while-statement: ["warn", [{"max":0}]] */
let doThe = 0;
do {
  console.log('dew: ' + i);
  i++;
} while (i < 5);

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1}]] */
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      
      // whiteSpaceIsEmpty: false -> (default) -> so this is valid
      
      
      x--;
    } while(x > 7);

    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let doYo = 0;
  do {
    
    console.log('do the dew: ' + i);
    
    i++;
  } while (i < 5);
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/do-while-statement: ["warn", [{"max":0}]] */
let doThe = 0;
do {

  console.log('dew: ' + i);

  i++;
} while (i < 5);

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1}]] */
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      
      // whiteSpaceIsEmpty: false -> (default) -> so this is valid
      
      
      x--;
    } while(x > 7);


    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let doYo = 0;
  do {
    
    console.log('do the dew: ' + i);
    
    
    i++;
  } while (i < 5);
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** DoWhileStatement interface
**Signature:**

```typescript
export interface DoWhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| test     |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.DoWhileStatement |             |

<br/><br/><br/>