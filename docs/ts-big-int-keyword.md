<!-- AUTO GENERATED via src/untested/rule-ts-big-int-keyword.ts -->
## `ts-big-int-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSBigIntKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSBigIntKeyword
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

**Full Name:** TSBigIntKeyword interface
**Signature:**

```typescript
export interface TSBigIntKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSBigIntKeyword |             |

<br/><br/><br/>