<!-- AUTO GENERATED via src/untested/rule-static-block.ts -->
## `static-block`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `StaticBlock`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
StaticBlock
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

**Full Name:** StaticBlock interface
**Signature:**

```typescript
export interface StaticBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | Statement                  |             |
| type     |           | AST_NODE_TYPES.StaticBlock |             |

<br/><br/><br/>