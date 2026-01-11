<!-- AUTO GENERATED via src/rule-class-body.ts -->
## `class-body`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassBody
```

#### 🟢 Pass
```js
/* eslint empty-newlines/class-body: ["warn", [{"max":0}]] */
class WinnieThePooh {
  constructor() {
    this.name = 'pooh';
    this.honey = 'pot';
  }
  whoIsThere() {
    return this.name;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
class WinnieTheWho {

  constructor() {

    this.name = 'who';
    this.honey = 'pot';

  }

  whoIsThere() {

    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    return this.honey;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":false}]] */
const WinnieTheFoo = class NamedWinnieTheFoo {

  constructor() {
    this.name = 'foo';
    this.honey = 'pot';
  }

  whoIsThere() {

    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/class-body: ["warn", [{"max":0}]] */
class WinnieThePooh {


  constructor() {
    this.name = 'pooh';

    this.honey = 'pot';
  }


  whoIsThere() {



    return this.name;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
class WinnieTheWho {


  constructor() {

    this.name = 'who';
    this.honey = 'pot';

  }


  whoIsThere() {



    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":false}]] */
const WinnieTheFoo = class NamedWinnieTheFoo {


  constructor() {
    this.name = 'foo';
    this.honey = 'pot';
  }


  whoIsThere() {



    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassBody interface
**Signature:**

```typescript
export interface ClassBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                     | Description |
| -------- | --------- | ------------------------ | ----------- |
| body     |           | ClassElement             |             |
| type     |           | AST_NODE_TYPES.ClassBody |             |

<br/><br/><br/>