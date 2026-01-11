<!-- AUTO GENERATED via src/rule-logical-expression.ts -->
## `logical-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `LogicalExpression`.

> alts: [`/binary`](./docs/binary.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
LogicalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/logical-expression: ["warn", [{"max":0,"inline":true}]] */
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser && hasCompletedTutorial) || hasPremiumSubscription;

/* eslint empty-newlines/logical-expression: ["warn", [{"max":1,"inline":true}]] */
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn
  || hasAdminRole;
```

#### 🔴 Fail
```js
/* eslint empty-newlines/logical-expression: ["warn", [{"max":0,"inline":true}]] */
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser

  && hasCompletedTutorial)


  || hasPremiumSubscription;

/* eslint empty-newlines/logical-expression: ["warn", [{"max":1,"inline":true}]] */
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn



  || hasAdminRole;
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** LogicalExpression interface
**Signature:**

```typescript
export interface LogicalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| left     |           | Expression                       |             |
| operator |           | `&&` \| `??` \| `\|\|`           |             |
| right    |           | Expression                       |             |
| type     |           | AST_NODE_TYPES.LogicalExpression |             |

<br/><br/><br/>