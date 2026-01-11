<!-- AUTO GENERATED via src/untested/rule-ts-external-module-reference.ts -->
## `ts-external-module-reference`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExternalModuleReference`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExternalModuleReference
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

**Full Name:** TSExternalModuleReference interface
**Signature:**

```typescript
export interface TSExternalModuleReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                     | Description |
| ---------- | --------- | ---------------------------------------- | ----------- |
| expression |           | StringLiteral                            |             |
| type       |           | AST_NODE_TYPES.TSExternalModuleReference |             |

<br/><br/><br/>