<!-- AUTO GENERATED via src/untested/rule-ts-enum-declaration.ts -->
## `ts-enum-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumDeclaration interface
**Signature:**

```typescript
export interface TSEnumDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description                          |
| -------- | --------- | -------------------------------- | ------------------------------------ |
| body     |           | TSEnumBody                       | The body of the enum.                |
| const    |           | boolean                          | Whether this is a `const` enum.    |
| declare  |           | boolean                          | Whether this is a `declare`d enum. |
| id       |           | Identifier                       | The enum name.                       |
| members  |           | TSEnumMember                     | The enum members.                    |
| type     |           | AST_NODE_TYPES.TSEnumDeclaration |                                      |

<br/><br/><br/>