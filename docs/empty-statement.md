<!-- AUTO GENERATED via src/untested/rule-empty-statement.ts -->
## `empty-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `EmptyStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
EmptyStatement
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

**Full Name:** EmptyStatement interface
**Signature:**

```typescript
export interface EmptyStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.EmptyStatement |             |

<br/><br/><br/>