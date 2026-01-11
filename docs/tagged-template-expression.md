<!-- AUTO GENERATED via src/untested/rule-tagged-template-expression.ts -->
## `tagged-template-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TaggedTemplateExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TaggedTemplateExpression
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

**Full Name:** TaggedTemplateExpression interface
**Signature:**

```typescript
export interface TaggedTemplateExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| quasi         |           | TemplateLiteral                           |             |
| tag           |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.TaggedTemplateExpression   |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>