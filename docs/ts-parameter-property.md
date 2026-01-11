<!-- AUTO GENERATED via src/untested/rule-ts-parameter-property.ts -->
## `ts-parameter-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSParameterProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSParameterProperty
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

**Full Name:** TSParameterProperty interface
**Signature:**

```typescript
export interface TSParameterProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                               | Description |
| ------------- | --------- | ---------------------------------- | ----------- |
| accessibility |           | Accessibility \| `undefined`         |             |
| decorators    |           | Decorator                          |             |
| override      |           | boolean                            |             |
| parameter     |           | AssignmentPattern \| BindingName   | RestElement |
| readonly      |           | boolean                            |             |
| static        |           | boolean                            |             |
| type          |           | AST_NODE_TYPES.TSParameterProperty |             |

<br/><br/><br/>