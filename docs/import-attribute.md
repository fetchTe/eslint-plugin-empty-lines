<!-- AUTO GENERATED via src/untested/rule-import-attribute.ts -->
## `import-attribute`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportAttribute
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

**Full Name:** ImportAttribute interface
**Signature:**

```typescript
export interface ImportAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| key      |           | Identifier \| Literal          |             |
| type     |           | AST_NODE_TYPES.ImportAttribute |             |
| value    |           | Literal                        |             |

<br/><br/><br/>