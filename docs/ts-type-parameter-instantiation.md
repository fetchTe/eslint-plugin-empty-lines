<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter-instantiation.ts -->
## `ts-type-parameter-instantiation`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameterInstantiation`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameterInstantiation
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

**Full Name:** TSTypeParameterInstantiation interface
**Signature:**

```typescript
export interface TSTypeParameterInstantiation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                        | Description |
| -------- | --------- | ------------------------------------------- | ----------- |
| params   |           | TypeNode                                    |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterInstantiation |             |

<br/><br/><br/>