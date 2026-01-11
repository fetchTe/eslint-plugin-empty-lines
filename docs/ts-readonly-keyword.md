<!-- AUTO GENERATED via src/untested/rule-ts-readonly-keyword.ts -->
## `ts-readonly-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSReadonlyKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSReadonlyKeyword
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

**Full Name:** TSReadonlyKeyword interface
**Signature:**

```typescript
export interface TSReadonlyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSReadonlyKeyword |             |

<br/><br/><br/>