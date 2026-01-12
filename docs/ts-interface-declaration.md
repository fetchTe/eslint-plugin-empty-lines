<!-- AUTO GENERATED via src/tested/rule-ts-interface-declaration.ts -->
## `ts-interface-declaration`

> alias: [`/ts-interface`](./docs/ts-interface.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-lines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;
  captain: string;
  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### 🔴 Fail
```js
/* eslint empty-lines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;

  captain: string;

  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceDeclaration interface
**Signature:**

```typescript
export interface TSInterfaceDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                          |
| -------------- | --------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| body           |           | TSInterfaceBody                         | The body of the interface                                                                                            |
| declare        |           | boolean                                 | Whether the interface was `declare`d                                                                               |
| extends        |           | TSInterfaceHeritage                     | The types this interface `extends`                                                                                 |
| id             |           | Identifier                              | The name of this interface                                                                                           |
| type           |           | AST_NODE_TYPES.TSInterfaceDeclaration   |                                                                                                                      |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the interface. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>