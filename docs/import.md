<!-- AUTO GENERATED via src/tested/rule-import.ts -->
## `import`

#### Description
This rule limits the number of consecutive empty lines allowed within `ImportDeclaration` and `ImportExpression`.Note, convenience/rule - targets [`import-declaration`](./rule-import-declaration.ts) and [`import-expression`](./rule-import-expression.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportDeclaration
ImportExpression
```

#### 🟢 Pass
```js
/* eslint empty-lines/import: ["warn", [{"max":0}]] */
import {
  useTests,
  ohNo,
  // comment
  // are 
  // ok
} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```

#### 🔴 Fail
```js
/* eslint empty-lines/import: ["warn", [{"max":0}]] */
import {
  useTests,


  ohNo,
  // comment
  // are 
  // ok


} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```




### ImportDeclaration - AST Spec Signature (typescript-eslint)
#

**Full Name:** ImportDeclaration interface
**Signature:**

```typescript
export interface ImportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description                                                                                                                                                                                  |
| ---------- | --------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                  | The assertions declared for the export.                                                                                                                                                      |
| attributes |           | ImportAttribute                  | The attributes declared for the export.                                                                                                                                                      |
| importKind |           | ImportKind                       | The kind of the import.                                                                                                                                                                      |
| source     |           | StringLiteral                    | The source module being imported from.                                                                                                                                                       |
| specifiers |           | ImportClause                     | The specifiers being imported. If this is an empty array then either there are no specifiers: ``` import {} from 'mod'; ``` Or it is a side-effect import: ``` import 'mod'; ``` |
| type       |           | AST_NODE_TYPES.ImportDeclaration |                                                                                                                                                                                              |



###  ImportExpression - AST Spec Signature (typescript-eslint)
#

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