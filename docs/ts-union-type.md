<!-- AUTO GENERATED via src/untested/rule-ts-union-type.ts -->
## `ts-union-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSUnionType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSUnionType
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

**Full Name:** TSUnionType interface
**Signature:**

```typescript
export interface TSUnionType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnionType |             |
| types    |           | TypeNode                   |             |

<br/><br/><br/>