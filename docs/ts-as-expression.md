<!-- AUTO GENERATED via src/untested/rule-ts-as-expression.ts -->
## `ts-as-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAsExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAsExpression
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

**Full Name:** TSAsExpression interface
**Signature:**

```typescript
export interface TSAsExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| expression     |           | Expression                    |             |
| type           |           | AST_NODE_TYPES.TSAsExpression |             |
| typeAnnotation |           | TypeNode                      |             |

<br/><br/><br/>