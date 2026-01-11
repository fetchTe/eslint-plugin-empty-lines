<!-- AUTO GENERATED via src/rule-export-named-declaration.ts -->
## `export-named-declaration`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportNamedDeclaration`.

> alts: [`/export`](./docs/export.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportNamedDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsNotIgnored =  () => {
    const a = 1;
    return a;
  }

  export {
    a,
    foo,
    bar
  };

/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {

    you,

    foo,
  };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsNotIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,


    foo,



    bar
  };

/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {



    you,

    foo,
  };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```

<br/><br/><br/>