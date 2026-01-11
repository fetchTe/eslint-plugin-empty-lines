<!-- AUTO GENERATED via src/untested/rule-ts-instantiation-expression.ts -->
## `ts-instantiation-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInstantiationExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInstantiationExpression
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

**Full Name:** TSInstantiationExpression interface
**Signature:**

```typescript
export interface TSInstantiationExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                     | Description |
| ------------- | --------- | ---------------------------------------- | ----------- |
| expression    |           | Expression                               |             |
| type          |           | AST_NODE_TYPES.TSInstantiationExpression |             |
| typeArguments |           | TSTypeParameterInstantiation             |             |

<br/><br/><br/>