<!-- AUTO GENERATED via src/untested/rule-ts-type-query.ts -->
## `ts-type-query`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeQuery`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeQuery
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

**Full Name:** TSTypeQuery interface
**Signature:**

```typescript
export interface TSTypeQuery extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| exprName      |           | EntityName \| TSImportType                |             |
| type          |           | AST_NODE_TYPES.TSTypeQuery                |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>