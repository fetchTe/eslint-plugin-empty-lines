<!-- AUTO GENERATED via src/rule-binary-expression.ts -->
## `binary-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `BinaryExpression`.In other words, any kind of maths and/or mathy operation: arithmetic, assignment, bitwise, comparison, `in`, and `instanceof` (colloquially known as smooth operators; loved in seven languages). 
```js
// Assignment operators
x += 1;    // addition assignment
x -= 1;    // subtraction assignment
x *= 1;    // multiplication assignment
x /= 1;    // division assignment
x %= 1;    // remainder assignment
x &= 1;    // bitwise AND assignment
x ^= 1;    // bitwise XOR assignment
x |= 1;    // bitwise OR assignment
x **= -1;  // exponentiation assignment
x <<= -1;  // left shift assignment
x >>= -1;  // signed right shift assignment
x >>>= 1;  // unsigned right shift assignment

// Arithmetic operators
x + 2;    // addition
x - 2;    // subtraction
x * 2;    // multiplication
x / 2;    // division
x % 2;    // modulus
x ** 2;   // exponentiation

// Comparison operators
x == '3'; // equality
x === 3;  // strict equality
x != '3'; // inequality
x !== 3;  // strict inequality
x > 3;    // greater than
x < 3;    // less than
x >= 3;   // greater than or equal
x <= 3;   // less than or equal

// Bitwise operators
x & 4;    // bitwise AND
x | 4;    // bitwise OR
x ^ 4;    // bitwise XOR
x << 4;   // left shift
x >> 4;   // signed right shift
x >>> 4;  // unsigned right shift

// In operator (has property)
x in { prop: 'value' };

// instanceof operator (is instanceof array)
x instanceof Array;
```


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
BinaryExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/binary-expression: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)
      >>> shift

      || butMaybe;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable

        > 3 ? 1

        + isVariable : isVariable;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2) ^ ((t - 1) >> 2) ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary-expression: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(((n|0x1F)<<2)^((n&0xFF)>>1)^((n^0xF)|0x1F)^(n>>>2))+1;
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/binary-expression: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)

      >>> shift

      || butMaybe;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable


        > 3 ? 1


        + isVariable : isVariable;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2)

      ^ ((t - 1) >> 2)

      ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary-expression: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(
      ((n | 0x1F)

       << 2)

      ^ ((n & 0xFF) >> 1)
      ^ ((n ^ 0xF)
         | 0x1F)
      ^ (n

         >>> 2)
  ) + 1;
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** BinaryExpression interface
**Signature:**

```typescript
export interface BinaryExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| left     |           | Expression \| PrivateIdentifier |             |
| operator |           | ValueOf<BinaryOperatorToText>   |             |
| right    |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.BinaryExpression |             |

<br/><br/><br/>