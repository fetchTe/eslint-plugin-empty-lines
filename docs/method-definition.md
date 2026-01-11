<!-- AUTO GENERATED via src/untested/rule-method-definition.ts -->
## `method-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MethodDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MethodDefinition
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

**Full Name:** MethodDefinition type
**Signature:**

```typescript
export type MethodDefinition = MethodDefinitionComputedName | MethodDefinitionNonComputedName;
```

<br/><br/><br/>