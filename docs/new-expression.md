<!-- AUTO GENERATED via src/untested/rule-new-expression.ts -->
## `new-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `NewExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
NewExpression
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

**Full Name:** NewExpression interface
**Signature:**

```typescript
export interface NewExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.NewExpression              |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>