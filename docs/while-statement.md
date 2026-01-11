<!-- AUTO GENERATED via src/rule-while-statement.ts -->
## `while-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `WhileStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
WhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/while-statement: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);

    i++;
  }


}

/* eslint empty-newlines/while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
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
/* eslint empty-newlines/while-statement: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);


    i++;
  }


}

/* eslint empty-newlines/while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    
    i++;
  }
}
```

#### AST Spec Signature (typescript-eslint)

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