<!-- AUTO GENERATED via src/untested/rule-property.ts -->
## `property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Property`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Property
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

**Full Name:** Property type
**Signature:**

```typescript
export type Property = PropertyComputedName | PropertyNonComputedName;
```

<br/><br/><br/>