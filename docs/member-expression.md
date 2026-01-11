<!-- AUTO GENERATED via src/untested/rule-member-expression.ts -->
## `member-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MemberExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MemberExpression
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

**Full Name:** MemberExpression type
**Signature:**

```typescript
export type MemberExpression = MemberExpressionComputedName | MemberExpressionNonComputedName;
```

<br/><br/><br/>