<!-- AUTO GENERATED via src/untested/rule-jsx-spread-child.ts -->
## `jsx-spread-child`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXSpreadChild`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXSpreadChild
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

**Full Name:** JSXSpreadChild interface
**Signature:**

```typescript
export interface JSXSpreadChild extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description |
| ---------- | --------- | -------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression |             |
| type       |           | AST_NODE_TYPES.JSXSpreadChild    |             |

<br/><br/><br/>