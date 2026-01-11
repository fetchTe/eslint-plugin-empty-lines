<!-- AUTO GENERATED via src/untested/rule-jsx-attribute.ts -->
## `jsx-attribute`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXAttribute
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

**Full Name:** JSXAttribute interface
**Signature:**

```typescript
export interface JSXAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |      |
| -------- | --------- | ---------------------------------- | ----------- | ---- |
| name     |           | JSXIdentifier \| JSXNamespacedName |             |      |
| type     |           | AST_NODE_TYPES.JSXAttribute        |             |      |
| value    |           | JSXElement \| JSXExpression        | Literal     | `null` |

<br/><br/><br/>