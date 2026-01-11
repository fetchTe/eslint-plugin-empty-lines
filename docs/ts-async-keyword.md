<!-- AUTO GENERATED via src/untested/rule-ts-async-keyword.ts -->
## `ts-async-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAsyncKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAsyncKeyword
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

**Full Name:** TSAsyncKeyword interface
**Signature:**

```typescript
export interface TSAsyncKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAsyncKeyword |             |

<br/><br/><br/>