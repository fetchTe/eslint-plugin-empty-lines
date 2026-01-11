<!-- AUTO GENERATED via src/untested/rule-ts-array-type.ts -->
## `ts-array-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSArrayType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSArrayType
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

**Full Name:** TSArrayType interface
**Signature:**

```typescript
export interface TSArrayType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                       | Description |
| ----------- | --------- | -------------------------- | ----------- |
| elementType |           | TypeNode                   |             |
| type        |           | AST_NODE_TYPES.TSArrayType |             |

<br/><br/><br/>