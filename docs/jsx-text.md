<!-- AUTO GENERATED via src/untested/rule-jsx-text.ts -->
## `jsx-text`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXText`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXText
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

**Full Name:** JSXText interface
**Signature:**

```typescript
export interface JSXText extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                   | Description |
| -------- | --------- | ---------------------- | ----------- |
| raw      |           | string                 |             |
| type     |           | AST_NODE_TYPES.JSXText |             |
| value    |           | string                 |             |

<br/><br/><br/>