<!-- AUTO GENERATED via src/untested/rule-ts-constructor-type.ts -->
## `ts-constructor-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConstructorType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConstructorType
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

**Full Name:** TSConstructorType interface
**Signature:**

```typescript
export interface TSConstructorType extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| abstract |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TSConstructorType |             |

<br/><br/><br/>