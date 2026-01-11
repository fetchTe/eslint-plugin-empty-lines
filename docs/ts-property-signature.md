<!-- AUTO GENERATED via src/untested/rule-ts-property-signature.ts -->
## `ts-property-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSPropertySignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSPropertySignature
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

**Full Name:** TSPropertySignature type
**Signature:**

```typescript
export type TSPropertySignature = TSPropertySignatureComputedName | TSPropertySignatureNonComputedName;
```

<br/><br/><br/>