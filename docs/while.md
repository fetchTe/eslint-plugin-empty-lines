<!-- AUTO GENERATED via src/rule-while.ts -->
## `while`

#### Description
This rule limits the number of consecutive empty lines allowed within `DoWhileStatement` and `WhileStatement`.Note, convenience/rule - targets[`do-while-statement`](./rule-do-while-statement.ts) and [`while-statement`](./rule-while-statement.ts).

> alts: [`/do-while-statement`](./docs/do-while-statement.md), [`/while-statement`](./docs/while-statement.md)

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
WhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/while: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);

    i++;
  }


}

/* eslint empty-newlines/while: ["warn", [{"max":0}]] */
let doThe = 0;
do {
  console.log('dew: ' + i);
  i++;
} while (i < 5);

/* eslint empty-newlines/while: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    i++;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/while: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);


    i++;
  }


}

/* eslint empty-newlines/while: ["warn", [{"max":0}]] */
let doThe = 0;
do {

  console.log('dew: ' + i);

  i++;
} while (i < 5);

/* eslint empty-newlines/while: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    
    i++;
  }
}
```




### DoWhileStatement - AST Spec Signature (typescript-eslint)
#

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



###  WhileStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** WhileStatement interface
**Signature:**

```typescript
export interface WhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| test     |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.WhileStatement |             |

<br/><br/><br/>