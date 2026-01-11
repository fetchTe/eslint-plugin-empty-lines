<!-- AUTO GENERATED via src/untested/rule-ts-type-reference.ts -->
## `ts-type-reference`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeReference`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeReference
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

**Full Name:** TSTypeReference interface
**Signature:**

```typescript
export interface TSTypeReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSTypeReference            |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
| typeName      |           | EntityName                                |             |

<br/><br/><br/>