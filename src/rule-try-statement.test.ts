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
const thePlug = plugin.rules['try-statement'] as never;

ruleTester.run('try-statement', thePlug, {
  valid: [
    {
      code: `
        function tryCatcharoo() { 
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
        function safeCatcher() {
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
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        function tryHarder() {
          try {
            const a = 1;


            return a;
          } catch (error) {
            console.error("Error:", error);
          }
        }
      `,
      output: `
        function tryHarder() {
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
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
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
        function catchMeIfYouCan() {
          try {
            const a = 1;


            return a;

          } catch (error) {

            console.error("Error:", error);
          }
        }
      `,
      output: `
        function catchMeIfYouCan() {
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
