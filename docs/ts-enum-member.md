<!-- AUTO GENERATED via src/untested/rule-ts-enum-member.ts -->
## `ts-enum-member`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumMember`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumMember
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

**Full Name:** TSEnumMember type
**Signature:**

```typescript
export type TSEnumMember = TSEnumMemberComputedName | TSEnumMemberNonComputedName;
```

<br/><br/><br/>