<!-- AUTO GENERATED via src/tested/rule-import-expression.ts -->
## `import-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportExpression`.

> alts: [`/import`](./docs/import.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportExpression
```

#### 🟢 Pass
```js
/* eslint empty-lines/import-expression: ["warn", [{"max":0}]] */
function MyTest() {
  import(
  'groovyModule'
  );
  return true
}
```

#### 🔴 Fail
```js
/* eslint empty-lines/import-expression: ["warn", [{"max":0}]] */
function MyTest() {
  import(


  'groovyModule'


  );
  return true
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportExpression interface
**Signature:**

```typescript
export interface ImportExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description                                      |
| ---------- | --------- | ------------------------------- | ------------------------------------------------ |
| attributes |           | Expression \| `null`              | The attributes declared for the dynamic import.  |
| options    |           | Expression \| `null`              | The options bag declared for the dynamic import. |
| source     |           | Expression                      |                                                  |
| type       |           | AST_NODE_TYPES.ImportExpression |                                                  |

<br/><br/><br/>