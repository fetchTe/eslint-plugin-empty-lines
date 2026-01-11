<!-- AUTO GENERATED via src/untested/rule-export-specifier.ts -->
## `export-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportSpecifier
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

**Full Name:** ExportSpecifier type
**Signature:**

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```

<br/><br/><br/>