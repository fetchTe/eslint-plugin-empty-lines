<!-- AUTO GENERATED via src/untested/rule-ts-this-type.ts -->
## `ts-this-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSThisType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSThisType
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

**Full Name:** TSThisType interface
**Signature:**

```typescript
export interface TSThisType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSThisType |             |

<br/><br/><br/>