<!-- AUTO GENERATED via src/untested/rule-property-definition.ts -->
## `property-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `PropertyDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
PropertyDefinition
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

**Full Name:** PropertyDefinition type
**Signature:**

```typescript
export type PropertyDefinition = PropertyDefinitionComputedName | PropertyDefinitionNonComputedName;
```

<br/><br/><br/>