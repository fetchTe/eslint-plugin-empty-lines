<!-- AUTO GENERATED via src/untested/rule-literal.ts -->
## `literal`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Literal`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Literal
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

**Full Name:** Literal type
**Signature:**

```typescript
export type Literal = BigIntLiteral | BooleanLiteral | NullLiteral | NumberLiteral | RegExpLiteral | StringLiteral;
```

<br/><br/><br/>