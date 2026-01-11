<!-- AUTO GENERATED via src/untested/rule-import-default-specifier.ts -->
## `import-default-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportDefaultSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportDefaultSpecifier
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

**Full Name:** ImportDefaultSpecifier interface
**Signature:**

```typescript
export interface ImportDefaultSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                  | Description |
| -------- | --------- | ------------------------------------- | ----------- |
| local    |           | Identifier                            |             |
| type     |           | AST_NODE_TYPES.ImportDefaultSpecifier |             |

<br/><br/><br/>