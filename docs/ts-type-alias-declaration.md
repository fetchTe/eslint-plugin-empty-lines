<!-- AUTO GENERATED via src/rule-ts-type-alias-declaration.ts -->
## `ts-type-alias-declaration`

> alias: [`/ts-type`](./docs/ts-type.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAliasDeclaration`.Note, targets anything that starts with `type`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAliasDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;
  sex: string;
  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; } & { location: string; };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }

  & { location: string; };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAliasDeclaration interface
**Signature:**

```typescript
export interface TSTypeAliasDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                     |
| -------------- | --------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| declare        |           | boolean                                 | Whether the type was `declare`d.                                                                              |
| id             |           | Identifier                              | The name of the type.                                                                                           |
| type           |           | AST_NODE_TYPES.TSTypeAliasDeclaration   |                                                                                                                 |
| typeAnnotation |           | TypeNode                                | The "value" (type) of the declaration                                                                           |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the type. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>