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
const thePlug = plugin.rules['while-statement'] as never;

ruleTester.run('while-statement', thePlug, {
  valid: [
    {
      options: [{ max: 1 }],
      code: `
        function whizBangLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);

            i++;
          }
        }
      `,
    },
    // whitespace empty lines
    {
      options: [{ max: 0, isWhiteSpaceEmpty: false }],
      code: `
        function spaceLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            
            
            i++;
          }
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
        function bumpyLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);


            i++;
          }


        }
      `,
      output: `
        function bumpyLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);

            i++;
          }


        }
      `,
    },
    // whitespace non-empty lines
    {
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        function whitespaceWobble() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            
            i++;
          }
        }
      `,
      output: `
        function whitespaceWobble() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            i++;
          }
        }
      `,
    },
  ],
});
