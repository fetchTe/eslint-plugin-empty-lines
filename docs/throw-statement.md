<!-- AUTO GENERATED via src/untested/rule-throw-statement.ts -->
## `throw-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ThrowStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ThrowStatement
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

**Full Name:** ThrowStatement interface
**Signature:**

```typescript
export interface ThrowStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| argument |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ThrowStatement |             |

<br/><br/><br/>