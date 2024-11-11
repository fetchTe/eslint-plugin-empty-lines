import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['try'] as never;


ruleTester.run('try', thePlug, {
  valid: [
    {
      code: `
        function test() {
          try {
            const a = 1;

            return a;
          } catch (error) {
            console.error("Error:", error);
          }
        }
      `,
      options: [{ max: 1 }],
    },
    {
      code: `
        function test() {
          try {
            // some code
          } catch (error) {

            console.log('caught')
          }

          console.log('outside')
        }
      `,
      options: [{ max: 1 }],
    },

  ],
  invalid: [
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        function test() {
          try {
            const a = 1;


            return a;
          } catch (error) {
            console.error("Error:", error);
          }
        }
      `,
      output: `
        function test() {
          try {
            const a = 1;

            return a;
          } catch (error) {
            console.error("Error:", error);
          }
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
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function test() {
          try {
            const a = 1;


            return a;

          } catch (error) {

            console.error("Error:", error);
          }
        }
      `,
      output: `
        function test() {
          try {
            const a = 1;
            return a;
          } catch (error) {
            console.error("Error:", error);
          }
        }
      `,
    },

  ],


});
