<!-- AUTO GENERATED via src/untested/rule-assignment-expression.ts -->
## `assignment-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AssignmentExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AssignmentExpression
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

**Full Name:** AssignmentExpression interface
**Signature:**

```typescript
export interface AssignmentExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                | Description |
| -------- | --------- | ----------------------------------- | ----------- |
| left     |           | Expression                          |             |
| operator |           | ValueOf<AssignmentOperatorToText>   |             |
| right    |           | Expression                          |             |
| type     |           | AST_NODE_TYPES.AssignmentExpression |             |

<br/><br/><br/>