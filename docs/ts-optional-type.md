<!-- AUTO GENERATED via src/untested/rule-ts-optional-type.ts -->
## `ts-optional-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSOptionalType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSOptionalType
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

**Full Name:** TSOptionalType interface
**Signature:**

```typescript
export interface TSOptionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSOptionalType |             |
| typeAnnotation |           | TypeNode                      |             |

<br/><br/><br/>