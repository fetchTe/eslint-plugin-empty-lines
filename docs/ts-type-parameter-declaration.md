<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter-declaration.ts -->
## `ts-type-parameter-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameterDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameterDeclaration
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

**Full Name:** TSTypeParameterDeclaration interface
**Signature:**

```typescript
export interface TSTypeParameterDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| params   |           | TSTypeParameter                           |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterDeclaration |             |

<br/><br/><br/>