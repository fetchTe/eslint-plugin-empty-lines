<!-- AUTO GENERATED via src/untested/rule-variable-declaration.ts -->
## `variable-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `VariableDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
VariableDeclaration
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

**Full Name:** VariableDeclaration type
**Signature:**

```typescript
export type VariableDeclaration = LetOrConstOrVarDeclaration | UsingDeclaration;
```

<br/><br/><br/>