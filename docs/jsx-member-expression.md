<!-- AUTO GENERATED via src/untested/rule-jsx-member-expression.ts -->
## `jsx-member-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXMemberExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXMemberExpression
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

**Full Name:** JSXMemberExpression interface
**Signature:**

```typescript
export interface JSXMemberExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| object   |           | JSXTagNameExpression               |             |
| property |           | JSXIdentifier                      |             |
| type     |           | AST_NODE_TYPES.JSXMemberExpression |             |

<br/><br/><br/>