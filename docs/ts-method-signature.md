<!-- AUTO GENERATED via src/untested/rule-ts-method-signature.ts -->
## `ts-method-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSMethodSignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSMethodSignature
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

**Full Name:** TSMethodSignature type
**Signature:**

```typescript
export type TSMethodSignature = TSMethodSignatureComputedName | TSMethodSignatureNonComputedName;
```

<br/><br/><br/>