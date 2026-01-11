<!-- AUTO GENERATED via src/untested/rule-ts-index-signature.ts -->
## `ts-index-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIndexSignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIndexSignature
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

**Full Name:** TSIndexSignature interface
**Signature:**

```typescript
export interface TSIndexSignature extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| accessibility  |           | Accessibility \| `undefined`      |             |
| parameters     |           | Parameter                       |             |
| readonly       |           | boolean                         |             |
| static         |           | boolean                         |             |
| type           |           | AST_NODE_TYPES.TSIndexSignature |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`   |             |

<br/><br/><br/>