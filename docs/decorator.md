<!-- AUTO GENERATED via src/untested/rule-decorator.ts -->
## `decorator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Decorator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Decorator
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

**Full Name:** Decorator interface
**Signature:**

```typescript
export interface Decorator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                     | Description |
| ---------- | --------- | ------------------------ | ----------- |
| expression |           | LeftHandSideExpression   |             |
| type       |           | AST_NODE_TYPES.Decorator |             |

<br/><br/><br/>