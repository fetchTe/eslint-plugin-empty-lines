<!-- AUTO GENERATED via src/rule-function-declaration.ts -->
## `function-declaration`

#### Description
This rule limits the number of consecutive empty lines allowed within a `FunctionDeclaration`.

> alts: [`/function`](./docs/function.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-declaration: ["warn", [{"max":0}]] */
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,
    // this is part of the FunctionDeclaration
    joe].join(' ') : yo;
}

/* eslint empty-newlines/function-declaration: ["warn", [{"max":1}]] */
function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {

        yield i;

    }

}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-declaration: ["warn", [{"max":0}]] */
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,

    // this is part of the FunctionDeclaration

    joe].join(' ') : yo;
}

/* eslint empty-newlines/function-declaration: ["warn", [{"max":1}]] */
function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {


        yield i;


    }


}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionDeclaration type
**Signature:**

```typescript
export type FunctionDeclaration = FunctionDeclarationWithName | FunctionDeclarationWithOptionalName;
```

<br/><br/><br/>