<!-- AUTO GENERATED via src/untested/rule-ts-any-keyword.ts -->
## `ts-any-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAnyKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAnyKeyword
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

**Full Name:** TSAnyKeyword interface
**Signature:**

```typescript
export interface TSAnyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAnyKeyword |             |

<br/><br/><br/>