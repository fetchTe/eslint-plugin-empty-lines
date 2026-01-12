/**                                                                       @about
@tbit: all the maths, mathy, <ins>and</ins> logic
       operators: `+ - * / > ^ < % & ? | = && || ??` _(implements TypeScript def)_
@note: This rule implements the TypeScript definition, which includes
       LogicalExpressions in addition to the standard cast of criminals. In
       other words, any kind of maths, mathy, nullish, OR, AND operation:
       arithmetic, assignment, bitwise, comparison, logical, `in`, and
       `instanceof` (colloquially known as smooth operators; loved in seven languages).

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

// Logical operators
x && 5;   // logical AND
x || 5;   // logical OR
x ?? 5;   // nullish coalescing
```


@targ: BinaryExpression interface, LogicalExpression interface
@alt: [BinaryExpression, LogicalExpression]
@docs: [BinaryExpression, LogicalExpression]
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleBinary = createNewRule({
  id: 'binary',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    BinaryExpression(node) {
      checkRule(node, context, processedRanges, opts);
    },
    // @implements: typescript def of BinaryExpression
    LogicalExpression(node) {
      (node.operator === '&&'
      || node.operator === '??'
      || node.operator === '||')
      && checkRule(node, context, processedRanges, opts);
    },
  };
});
export default ruleBinary;
