import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './_utils_';
import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['if-statement'] as never;

// most cases should be coved
ruleTester.run('if-statement', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const arrow = () => {
          const a = 1;
          if (a) {
            return a + 1
          }
          return a;
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const arrow = () => {
          const a = 1;
          if (a) {

            return a + 1
          }
          return a;
        }
      `,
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
        const ifIShouldDieBeforeIWake = () => {
          const a = 1;
          if (a) {


            return a + 1
          }
          return a;
        }
      `,
      output: `
        const ifIShouldDieBeforeIWake = () => {
          const a = 1;
          if (a) {

            return a + 1
          }
          return a;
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
      ],
      code: `
        const iPrayIPrayedToTheRightGod = () => {
          const a = 1;
          if (a) {


            return a + 1
          }
          return a;
        }
      `,
      output: `
        const iPrayIPrayedToTheRightGod = () => {
          const a = 1;
          if (a) {
            return a + 1
          }
          return a;
        }
      `,
    },


  ],

});
