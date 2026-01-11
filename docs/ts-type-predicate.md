<!-- AUTO GENERATED via src/untested/rule-ts-type-predicate.ts -->
## `ts-type-predicate`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypePredicate`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypePredicate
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

**Full Name:** TSTypePredicate interface
**Signature:**

```typescript
export interface TSTypePredicate extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| asserts        |           | boolean                        |             |
| parameterName  |           | Identifier \| TSThisType       |             |
| type           |           | AST_NODE_TYPES.TSTypePredicate |             |
| typeAnnotation |           | TSTypeAnnotation \| `null`       |             |

<br/><br/><br/>