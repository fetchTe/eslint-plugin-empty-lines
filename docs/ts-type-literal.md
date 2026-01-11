<!-- AUTO GENERATED via src/rule-ts-type-literal.ts -->
## `ts-type-literal`

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeLiteral`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeLiteral
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;
  sex: string;
  location: string;
};

/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0,"inline":true}]] */
type YourType = { age: number; }

  & { sex: string; }

  & { location: string; };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};

/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0,"inline":true}]] */
type YourType = {

  age: number;

  }

  & { sex: string; }

  & { location: string; };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeLiteral interface
**Signature:**

```typescript
export interface TSTypeLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| members  |           | TypeElement                  |             |
| type     |           | AST_NODE_TYPES.TSTypeLiteral |             |

<br/><br/><br/>