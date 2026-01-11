<!-- AUTO GENERATED via src/untested/rule-identifier.ts -->
## `identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `Identifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Identifier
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

**Full Name:** Identifier interface
**Signature:**

```typescript
export interface Identifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| name           |           | string                        |             |
| optional       |           | boolean                       |             |
| type           |           | AST_NODE_TYPES.Identifier     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |

<br/><br/><br/>