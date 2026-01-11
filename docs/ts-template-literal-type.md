<!-- AUTO GENERATED via src/untested/rule-ts-template-literal-type.ts -->
## `ts-template-literal-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTemplateLiteralType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTemplateLiteralType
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

**Full Name:** TSTemplateLiteralType interface
**Signature:**

```typescript
export interface TSTemplateLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description |
| -------- | --------- | ------------------------------------ | ----------- |
| quasis   |           | TemplateElement                      |             |
| type     |           | AST_NODE_TYPES.TSTemplateLiteralType |             |
| types    |           | TypeNode                             |             |

<br/><br/><br/>