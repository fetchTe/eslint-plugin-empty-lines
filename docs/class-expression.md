<!-- AUTO GENERATED via src/untested/rule-class-expression.ts -->
## `class-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassExpression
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

**Full Name:** ClassExpression interface
**Signature:**

```typescript
export interface ClassExpression extends ClassBase 
```
**Extends:** ClassBase

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| abstract |           | `false`                          |             |
| declare  |           | `false`                          |             |
| type     |           | AST_NODE_TYPES.ClassExpression |             |

<br/><br/><br/>