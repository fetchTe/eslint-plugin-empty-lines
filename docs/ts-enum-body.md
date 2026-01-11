<!-- AUTO GENERATED via src/untested/rule-ts-enum-body.ts -->
## `ts-enum-body`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumBody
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

**Full Name:** TSEnumBody interface
**Signature:**

```typescript
export interface TSEnumBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| members  |           | TSEnumMember              |             |
| type     |           | AST_NODE_TYPES.TSEnumBody |             |

<br/><br/><br/>