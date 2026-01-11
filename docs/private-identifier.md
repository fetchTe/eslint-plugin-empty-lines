<!-- AUTO GENERATED via src/untested/rule-private-identifier.ts -->
## `private-identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `PrivateIdentifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
PrivateIdentifier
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

**Full Name:** PrivateIdentifier interface
**Signature:**

```typescript
export interface PrivateIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | string                           |             |
| type     |           | AST_NODE_TYPES.PrivateIdentifier |             |

<br/><br/><br/>