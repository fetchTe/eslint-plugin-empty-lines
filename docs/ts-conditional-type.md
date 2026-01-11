<!-- AUTO GENERATED via src/untested/rule-ts-conditional-type.ts -->
## `ts-conditional-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConditionalType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConditionalType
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

**Full Name:** TSConditionalType interface
**Signature:**

```typescript
export interface TSConditionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                             | Description |
| ----------- | --------- | -------------------------------- | ----------- |
| checkType   |           | TypeNode                         |             |
| extendsType |           | TypeNode                         |             |
| falseType   |           | TypeNode                         |             |
| trueType    |           | TypeNode                         |             |
| type        |           | AST_NODE_TYPES.TSConditionalType |             |

<br/><br/><br/>