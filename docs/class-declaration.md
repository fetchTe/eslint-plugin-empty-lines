<!-- AUTO GENERATED via src/untested/rule-class-declaration.ts -->
## `class-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassDeclaration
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

**Full Name:** ClassDeclaration type
**Signature:**

```typescript
export type ClassDeclaration = ClassDeclarationWithName | ClassDeclarationWithOptionalName;
```

<br/><br/><br/>