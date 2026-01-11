<!-- AUTO GENERATED via src/untested/rule-meta-property.ts -->
## `meta-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MetaProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MetaProperty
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

**Full Name:** MetaProperty interface
**Signature:**

```typescript
export interface MetaProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| meta     |           | Identifier                  |             |
| property |           | Identifier                  |             |
| type     |           | AST_NODE_TYPES.MetaProperty |             |

<br/><br/><br/>