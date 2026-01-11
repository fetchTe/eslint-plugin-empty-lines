<!-- AUTO GENERATED via src/untested/rule-template-element.ts -->
## `template-element`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TemplateElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TemplateElement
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

**Full Name:** TemplateElement interface
**Signature:**

```typescript
export interface TemplateElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| tail     |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TemplateElement   |             |
| value    |           | { cooked: string; raw: string; } |             |

<br/><br/><br/>