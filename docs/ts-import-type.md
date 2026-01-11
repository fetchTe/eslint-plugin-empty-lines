<!-- AUTO GENERATED via src/untested/rule-ts-import-type.ts -->
## `ts-import-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSImportType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSImportType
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

**Full Name:** TSImportType interface
**Signature:**

```typescript
export interface TSImportType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                 | Description |
| ------------- | --------- | ------------------------------------ | ----------- |
| argument      |           | TypeNode                             |             |
| qualifier     |           | EntityName \| `null`                   |             |
| type          |           | AST_NODE_TYPES.TSImportType          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `null` |             |

<br/><br/><br/>