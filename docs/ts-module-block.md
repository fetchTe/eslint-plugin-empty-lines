<!-- AUTO GENERATED via src/untested/rule-ts-module-block.ts -->
## `ts-module-block`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSModuleBlock`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSModuleBlock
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

**Full Name:** TSModuleBlock interface
**Signature:**

```typescript
export interface TSModuleBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | ProgramStatement             |             |
| type     |           | AST_NODE_TYPES.TSModuleBlock |             |

<br/><br/><br/>