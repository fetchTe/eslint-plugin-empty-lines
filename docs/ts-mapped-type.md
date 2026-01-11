<!-- AUTO GENERATED via src/untested/rule-ts-mapped-type.ts -->
## `ts-mapped-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSMappedType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSMappedType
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

**Full Name:** TSMappedType interface
**Signature:**

```typescript
export interface TSMappedType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                        | Description |           |
| -------------- | --------- | --------------------------- | ----------- | --------- |
| constraint     |           | TypeNode                    |             |           |
| key            |           | Identifier                  |             |           |
| nameType       |           | TypeNode \| `null`            |             |           |
| optional       |           | boolean \| `+`              | `-`         | `undefined` |
| readonly       |           | boolean \| `+`              | `-`         | `undefined` |
| type           |           | AST_NODE_TYPES.TSMappedType |             |           |
| typeAnnotation |           | TypeNode \| `undefined`       |             |           |
| typeParameter  |           | TSTypeParameter             |             |           |

<br/><br/><br/>