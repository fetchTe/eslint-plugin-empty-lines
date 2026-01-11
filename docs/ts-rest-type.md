<!-- AUTO GENERATED via src/untested/rule-ts-rest-type.ts -->
## `ts-rest-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSRestType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSRestType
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

**Full Name:** TSRestType interface
**Signature:**

```typescript
export interface TSRestType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSRestType |             |
| typeAnnotation |           | TypeNode                  |             |

<br/><br/><br/>