<!-- AUTO GENERATED via src/untested/rule-ts-call-signature-declaration.ts -->
## `ts-call-signature-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSCallSignatureDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSCallSignatureDeclaration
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

**Full Name:** TSCallSignatureDeclaration interface
**Signature:**

```typescript
export interface TSCallSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSCallSignatureDeclaration |             |

<br/><br/><br/>