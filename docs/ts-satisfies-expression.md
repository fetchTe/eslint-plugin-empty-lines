<!-- AUTO GENERATED via src/untested/rule-ts-satisfies-expression.ts -->
## `ts-satisfies-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSSatisfiesExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSSatisfiesExpression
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

**Full Name:** TSSatisfiesExpression interface
**Signature:**

```typescript
export interface TSSatisfiesExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                 | Description |
| -------------- | --------- | ------------------------------------ | ----------- |
| expression     |           | Expression                           |             |
| type           |           | AST_NODE_TYPES.TSSatisfiesExpression |             |
| typeAnnotation |           | TypeNode                             |             |

<br/><br/><br/>