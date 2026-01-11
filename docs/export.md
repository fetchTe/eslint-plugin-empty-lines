<!-- AUTO GENERATED via src/rule-export.ts -->
## `export`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportNamedDeclaration`.Note, s: modified version of [`export-named-declaration`](./rule-export-named-declaration.ts) that only targets [`export-specifier`](./rule-export-specifier.ts) and ignores others like [`variable-declaration`](./rule-variable-declaration.ts) and [`export-named-declaration`](./rule-export-named-declaration.ts).

> alts: [`/export-named-declaration`](./docs/export-named-declaration.md)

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
/* eslint empty-newlines/export: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,
    foo,
    bar
  };

/* eslint empty-newlines/export: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {

    you,

    foo,
  };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/export: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,


    foo,



    bar
  };

/* eslint empty-newlines/export: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {



    you,

    foo,
  };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type > ExportSpecifier type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```

<br/><br/><br/>