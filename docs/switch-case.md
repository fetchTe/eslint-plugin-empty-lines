<!-- AUTO GENERATED via src/rule-switch-case.ts -->
## `switch-case`

#### Description
This rule limits the number of consecutive empty lines allowed within a `SwitchCase`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SwitchCase
```

#### 🟢 Pass
```js
/* eslint empty-newlines/switch-case: ["warn", [{"max":0}]] */
function funkySwitch(value) {
  switch (value) {
    case 1:
      console.log('one');
      break;

    case 2:
      console.log('two');
      break;


    default:
      console.log('default');
  }
}

/* eslint empty-newlines/switch-case: ["warn", [{"max":1}]] */
function switchMeOff(value) {
  switch (value) {
    case 1:
      console.log('one');

      break;




    case 2:
      console.log('two');
      break;

    default:
      console.log('default');
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/switch-case: ["warn", [{"max":0}]] */
function funkySwitch(value) {
  switch (value) {
    case 1:

      console.log('one');
      break;

    case 2:
      console.log('two');


      break;


    default:
      console.log('default');
  }
}

/* eslint empty-newlines/switch-case: ["warn", [{"max":1}]] */
function switchMeOff(value) {
  switch (value) {
    case 1:
      console.log('one');



      break;




    case 2:
      console.log('two');
      break;

    default:
      console.log('default');
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchCase interface
**Signature:**

```typescript
export interface SwitchCase extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                      | Description |
| ---------- | --------- | ------------------------- | ----------- |
| consequent |           | Statement                 |             |
| test       |           | Expression \| `null`        |             |
| type       |           | AST_NODE_TYPES.SwitchCase |             |

<br/><br/><br/>