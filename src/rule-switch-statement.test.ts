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
const thePlug = plugin.rules['switch-statement'] as never;

ruleTester.run('switch-statement', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        function testSwitch() {
          switch (variable) {
            case 1:
              break;
            case 2:
              break;
            default:
              break;
          }
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function testSwitch() {
          switch (variable) {
            case 1:

              break;

            case 2:
              break;

            default:

              break;
          }
        }
      `,
    },

  ],


  invalid: [
    // switch case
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
      ],
      code: `
        function theOldSwitcheroo() {
          switch (variable) {
            case 1:


              break;
            case 2:
              break;


            default:
              break;
          }
        }
      `,
      output: `
        function theOldSwitcheroo() {
          switch (variable) {
            case 1:

              break;
            case 2:
              break;

            default:
              break;
          }
        }
      `,
    },

    // switch case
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
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function switchinAndSaddleStitch() {
          switch (variable) {
            case 1:

              break;
            case 2:

              break;

            default:
              break;
          }
        }
      `,
      output: `
        function switchinAndSaddleStitch() {
          switch (variable) {
            case 1:
              break;
            case 2:
              break;
            default:
              break;
          }
        }
      `,
    },
  ],
});
