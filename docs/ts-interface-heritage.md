<!-- AUTO GENERATED via src/untested/rule-ts-interface-heritage.ts -->
## `ts-interface-heritage`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceHeritage`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceHeritage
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

**Full Name:** TSInterfaceHeritage interface
**Signature:**

```typescript
export interface TSInterfaceHeritage extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSInterfaceHeritage |             |

<br/><br/><br/>