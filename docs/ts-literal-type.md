<!-- AUTO GENERATED via src/untested/rule-ts-literal-type.ts -->
## `ts-literal-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSLiteralType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSLiteralType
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

**Full Name:** TSLiteralType interface
**Signature:**

```typescript
export interface TSLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description      |
| -------- | --------- | ------------------------------------ | ---------------- |
| literal  |           | LiteralExpression \| UnaryExpression | UpdateExpression |
| type     |           | AST_NODE_TYPES.TSLiteralType         |                  |

<br/><br/><br/>