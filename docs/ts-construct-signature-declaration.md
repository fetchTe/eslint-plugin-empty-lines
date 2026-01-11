<!-- AUTO GENERATED via src/untested/rule-ts-construct-signature-declaration.ts -->
## `ts-construct-signature-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConstructSignatureDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConstructSignatureDeclaration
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

**Full Name:** TSConstructSignatureDeclaration interface
**Signature:**

```typescript
export interface TSConstructSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                           | Description |
| -------- | --------- | ---------------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSConstructSignatureDeclaration |             |

<br/><br/><br/>