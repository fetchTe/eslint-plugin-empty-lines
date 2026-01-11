<!-- AUTO GENERATED via src/untested/rule-assignment-pattern.ts -->
## `assignment-pattern`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AssignmentPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AssignmentPattern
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

**Full Name:** AssignmentPattern interface
**Signature:**

```typescript
export interface AssignmentPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                             | Description |
| -------------- | --------- | -------------------------------- | ----------- |
| decorators     |           | Decorator                        |             |
| left           |           | BindingName                      |             |
| optional       |           | boolean                          |             |
| right          |           | Expression                       |             |
| type           |           | AST_NODE_TYPES.AssignmentPattern |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`    |             |

<br/><br/><br/>