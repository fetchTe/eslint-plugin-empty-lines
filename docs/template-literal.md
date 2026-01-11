<!-- AUTO GENERATED via src/untested/rule-template-literal.ts -->
## `template-literal`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TemplateLiteral`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TemplateLiteral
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

**Full Name:** TemplateLiteral interface
**Signature:**

```typescript
export interface TemplateLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                           | Description |
| ----------- | --------- | ------------------------------ | ----------- |
| expressions |           | Expression                     |             |
| quasis      |           | TemplateElement                |             |
| type        |           | AST_NODE_TYPES.TemplateLiteral |             |

<br/><br/><br/>