<!-- AUTO GENERATED via src/untested/rule-super.ts -->
## `super`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Super`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Super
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

**Full Name:** Super interface
**Signature:**

```typescript
export interface Super extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                 | Description |
| -------- | --------- | -------------------- | ----------- |
| type     |           | AST_NODE_TYPES.Super |             |

<br/><br/><br/>