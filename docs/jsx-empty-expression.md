<!-- AUTO GENERATED via src/rule-jsx-empty-expression.ts -->
## `jsx-empty-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXEmptyExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXEmptyExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0}]] */
const SticksAndStones = () => {
  return <div>
    {
      /*
      break my bones
      */
    }
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":1}]] */
const MiddleBreak = () => {
  return <div>
    {/*

give me a break
         a middle break

    */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":""}]] */
const TrulyEmpty = () => <inside>
  {}
</inside>;

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":true}]] */
const BreakMyLine = () => {
  return <div>
    {/* No Breaks */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":"   "}]] */
const BreakMyStars = () => {
  return <div>
    {   /*   With Thrice The Space   */   }
  </div>;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0}]] */
const SticksAndStones = () => {
  return <div>
    {

      /*

      break my bones

      */

    }
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":1}]] */
const MiddleBreak = () => {
  return <div>
    {/*




give me a break
         a middle break

    */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":""}]] */
const TrulyEmpty = () => <inside>
  {


  }
</inside>;

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":true}]] */
const BreakMyLine = () => {
  return <div>
    {/*

    No Breaks */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":"   "}]] */
const BreakMyStars = () => {
  return <div>
    {

      /*

      With Thrice The Space

      */

    }
  </div>;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXEmptyExpression interface
**Signature:**

```typescript
export interface JSXEmptyExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXEmptyExpression |             |

<br/><br/><br/>