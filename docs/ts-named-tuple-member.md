<!-- AUTO GENERATED via src/untested/rule-ts-named-tuple-member.ts -->
## `ts-named-tuple-member`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNamedTupleMember`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNamedTupleMember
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

**Full Name:** TSNamedTupleMember interface
**Signature:**

```typescript
export interface TSNamedTupleMember extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| elementType |           | TypeNode                          |             |
| label       |           | Identifier                        |             |
| optional    |           | boolean                           |             |
| type        |           | AST_NODE_TYPES.TSNamedTupleMember |             |

<br/><br/><br/>