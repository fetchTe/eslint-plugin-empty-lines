<!-- AUTO GENERATED via src/untested/rule-accessor-property.ts -->
## `accessor-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AccessorProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AccessorProperty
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

**Full Name:** AccessorProperty type
**Signature:**

```typescript
export type AccessorProperty = AccessorPropertyComputedName | AccessorPropertyNonComputedName;
```

<br/><br/><br/>