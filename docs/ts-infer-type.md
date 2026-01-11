<!-- AUTO GENERATED via src/untested/rule-ts-infer-type.ts -->
## `ts-infer-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInferType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInferType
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

**Full Name:** TSInferType interface
**Signature:**

```typescript
export interface TSInferType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                       | Description |
| ------------- | --------- | -------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSInferType |             |
| typeParameter |           | TSTypeParameter            |             |

<br/><br/><br/>