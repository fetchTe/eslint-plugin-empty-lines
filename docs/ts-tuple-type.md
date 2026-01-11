<!-- AUTO GENERATED via src/untested/rule-ts-tuple-type.ts -->
## `ts-tuple-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTupleType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTupleType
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

**Full Name:** TSTupleType interface
**Signature:**

```typescript
export interface TSTupleType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                       | Description |
| ------------ | --------- | -------------------------- | ----------- |
| elementTypes |           | TypeNode                   |             |
| type         |           | AST_NODE_TYPES.TSTupleType |             |

<br/><br/><br/>