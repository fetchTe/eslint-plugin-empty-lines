<!-- AUTO GENERATED via src/untested/rule-ts-class-implements.ts -->
## `ts-class-implements`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSClassImplements`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSClassImplements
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

**Full Name:** TSClassImplements interface
**Signature:**

```typescript
export interface TSClassImplements extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSClassImplements |             |

<br/><br/><br/>