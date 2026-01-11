<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter.ts -->
## `ts-type-parameter`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameter`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameter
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

**Full Name:** TSTypeParameter interface
**Signature:**

```typescript
export interface TSTypeParameter extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| const      |           | boolean                        |             |
| constraint |           | TypeNode \| `undefined`          |             |
| default    |           | TypeNode \| `undefined`          |             |
| in         |           | boolean                        |             |
| name       |           | Identifier                     |             |
| out        |           | boolean                        |             |
| type       |           | AST_NODE_TYPES.TSTypeParameter |             |

<br/><br/><br/>