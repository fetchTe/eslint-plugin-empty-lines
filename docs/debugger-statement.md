<!-- AUTO GENERATED via src/untested/rule-debugger-statement.ts -->
## `debugger-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `DebuggerStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
DebuggerStatement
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

**Full Name:** DebuggerStatement interface
**Signature:**

```typescript
export interface DebuggerStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.DebuggerStatement |             |

<br/><br/><br/>