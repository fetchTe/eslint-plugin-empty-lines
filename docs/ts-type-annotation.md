<!-- AUTO GENERATED via src/untested/rule-ts-type-annotation.ts -->
## `ts-type-annotation`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAnnotation`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAnnotation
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

**Full Name:** TSTypeAnnotation interface
**Signature:**

```typescript
export interface TSTypeAnnotation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSTypeAnnotation |             |
| typeAnnotation |           | TypeNode                        |             |

<br/><br/><br/>