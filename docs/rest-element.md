<!-- AUTO GENERATED via src/untested/rule-rest-element.ts -->
## `rest-element`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `RestElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
RestElement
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

**Full Name:** RestElement interface
**Signature:**

```typescript
export interface RestElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| argument       |           | DestructuringPattern           |             |
| decorators     |           | Decorator                      |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.RestElement     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |
| value          |           | AssignmentPattern \| `undefined` |             |

<br/><br/><br/>