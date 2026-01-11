<!-- AUTO GENERATED via src/untested/rule-variable-declarator.ts -->
## `variable-declarator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `VariableDeclarator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
VariableDeclarator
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

**Full Name:** VariableDeclarator type
**Signature:**

```typescript
export type VariableDeclarator = LetOrConstOrVarDeclarator | UsingDeclarator;
```

<br/><br/><br/>