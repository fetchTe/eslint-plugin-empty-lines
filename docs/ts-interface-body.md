<!-- AUTO GENERATED via src/untested/rule-ts-interface-body.ts -->
## `ts-interface-body`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceBody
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

**Full Name:** TSInterfaceBody interface
**Signature:**

```typescript
export interface TSInterfaceBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| body     |           | TypeElement                    |             |
| type     |           | AST_NODE_TYPES.TSInterfaceBody |             |

<br/><br/><br/>