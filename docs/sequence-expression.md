<!-- AUTO GENERATED via src/untested/rule-sequence-expression.ts -->
## `sequence-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `SequenceExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SequenceExpression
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

**Full Name:** SequenceExpression interface
**Signature:**

```typescript
export interface SequenceExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| expressions |           | Expression                        |             |
| type        |           | AST_NODE_TYPES.SequenceExpression |             |

<br/><br/><br/>