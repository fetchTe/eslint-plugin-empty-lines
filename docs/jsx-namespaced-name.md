<!-- AUTO GENERATED via src/untested/rule-jsx-namespaced-name.ts -->
## `jsx-namespaced-name`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXNamespacedName`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXNamespacedName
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

**Full Name:** JSXNamespacedName interface
**Signature:**

```typescript
export interface JSXNamespacedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                             | Description |
| --------- | --------- | -------------------------------- | ----------- |
| name      |           | JSXIdentifier                    |             |
| namespace |           | JSXIdentifier                    |             |
| type      |           | AST_NODE_TYPES.JSXNamespacedName |             |

<br/><br/><br/>