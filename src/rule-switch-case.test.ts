import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['switch-case'] as never;


ruleTester.run('switch-case', thePlug, {
  valid: [
    {
      code: `
        function getSwitchy(value) {
          switch (value) {
            case 1:
              console.log('one');
              break;
            case 2:
              console.log('two');
              break;
            default:
              console.log('default');
          }
        }
      `,
      options: [{ max: 0 }],
    },
    {
      code: `
        function switchMeOn(value) {
          switch (value) {
            case 1:
              console.log('one');
              break;

            case 2:
              console.log('two');
              break;

            default:
              console.log('default');
          }
        }
      `,
      options: [{ max: 1 }],
    },
  ],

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
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function funkySwitch(value) {
          switch (value) {
            case 1:

              console.log('one');
              break;

            case 2:
              console.log('two');


              break;


            default:
              console.log('default');
          }
        }`,
      output: `
        function funkySwitch(value) {
          switch (value) {
            case 1:
              console.log('one');
              break;

            case 2:
              console.log('two');
              break;


            default:
              console.log('default');
          }
        }`,
    },
    {
      options: [{ max: 1 }],
      code: `
        function switchMeOff(value) {
          switch (value) {
            case 1:
              console.log('one');



              break;




            case 2:
              console.log('two');
              break;

            default:
              console.log('default');
          }
        }`,

      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      output: `
        function switchMeOff(value) {
          switch (value) {
            case 1:
              console.log('one');

              break;




            case 2:
              console.log('two');
              break;

            default:
              console.log('default');
          }
        }`,
    },
  ],
});
