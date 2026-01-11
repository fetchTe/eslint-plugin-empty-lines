<!-- AUTO GENERATED via src/untested/rule-import-namespace-specifier.ts -->
## `import-namespace-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportNamespaceSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportNamespaceSpecifier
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

**Full Name:** ImportNamespaceSpecifier interface
**Signature:**

```typescript
export interface ImportNamespaceSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                    | Description |
| -------- | --------- | --------------------------------------- | ----------- |
| local    |           | Identifier                              |             |
| type     |           | AST_NODE_TYPES.ImportNamespaceSpecifier |             |

<br/><br/><br/>