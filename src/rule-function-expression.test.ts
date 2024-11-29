import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['function-expression'] as never;

ruleTester.run('function-expression', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
const calculator = {
    add: function (a, b) {
      return a + b;
    }
};
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
const calculator = { add: function (a, b) { return a + b; } };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
let callback = function namedFunctionExpression(val) {

    return val > 0 ? "positive" : "non-positive";
};


    `,
    },
    {
      options: [{ max: 1 }],
      code: `
// Named function expression assigned to a variable
const factorial = function computeFactorial(n) {

    if (n <= 1)

        return 1;

    return n * computeFactorial(n - 1);
};

    `,
    },
  ],


  // @id::invalid
  invalid: [

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `

const factorial = function computeFactorial(n) {
    if (n <= 1)

        return 1;

    return n * computeFactorial(n - 1);
};

`,
      output: `

const factorial = function computeFactorial(n) {
    if (n <= 1)
        return 1;
    return n * computeFactorial(n - 1);
};

`,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
(function() {


  const message = "Im IIFE about this function";


  console.log(message);


})();
`,
      output: `
(function() {

  const message = "Im IIFE about this function";

  console.log(message);

})();
`,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `

const calculate = {
    work: function (a, b) {
      return a + b;

    }
};

`,
      output: `

const calculate = {
    work: function (a, b) {
      return a + b;
    }
};

`,
    },

  ],

});
