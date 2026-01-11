<!-- AUTO GENERATED via src/untested/rule-ts-type-assertion.ts -->
## `ts-type-assertion`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAssertion`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAssertion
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

**Full Name:** TSTypeAssertion interface
**Signature:**

```typescript
export interface TSTypeAssertion extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| expression     |           | Expression                     |             |
| type           |           | AST_NODE_TYPES.TSTypeAssertion |             |
| typeAnnotation |           | TypeNode                       |             |

<br/><br/><br/>