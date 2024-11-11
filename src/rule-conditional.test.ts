import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['conditional'] as never;

ruleTester.run('conditional', thePlug, {
  valid: [
    // Ternary operator - valid
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition ? value1 : value2;
          return result;
        }
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition
            ? value1
            : value2;
          return result;
        }
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition ? value1
            : value2;
          return result;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const result = condition ?

            value1 : value2;

          return result;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const result = condition

          ? value1

          : value2;
          return result;
        }
      `,
    },


  ],
  invalid: [
    // Ternary operator - invalid
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function test() {
          const result = condition ?



            value1 : value2;


          return result;
        }
      `,
      output: `
        function test() {
          const result = condition ?

            value1 : value2;


          return result;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        function test() {
          const result = condition


            ? value1



            : value2;
          return result;
        }
      `,
      output: `
        function test() {
          const result = condition
            ? value1
            : value2;
          return result;
        }
      `,
    },


  ],
});
