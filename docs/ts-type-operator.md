<!-- AUTO GENERATED via src/untested/rule-ts-type-operator.ts -->
## `ts-type-operator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeOperator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeOperator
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

**Full Name:** TSTypeOperator interface
**Signature:**

```typescript
export interface TSTypeOperator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| operator       |           | `keyof` \| `readonly`         | `unique`    |
| type           |           | AST_NODE_TYPES.TSTypeOperator |             |
| typeAnnotation |           | TypeNode \| `undefined`         |             |

<br/><br/><br/>