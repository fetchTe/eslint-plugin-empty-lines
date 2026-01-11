<!-- AUTO GENERATED via src/untested/rule-jsx-identifier.ts -->
## `jsx-identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXIdentifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXIdentifier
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

**Full Name:** JSXIdentifier interface
**Signature:**

```typescript
export interface JSXIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| name     |           | string                       |             |
| type     |           | AST_NODE_TYPES.JSXIdentifier |             |

<br/><br/><br/>