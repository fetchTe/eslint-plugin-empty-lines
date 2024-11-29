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
const thePlug = plugin.rules['array-expression'] as never;

ruleTester.run('array-expression', thePlug, {

  valid: [

    {
      options: [{ max: 0 }],
      code: `
const fn = () => ([
true,
'in an array, not function',
false,
]);
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        const myArray = [
          1,
          2,
          3,
        ];
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        const nestedArray = [
          1,

          2, [
          1,
          2,

          3,
          ],
          3,
        ];
      `,
    },

  ],


  invalid: [

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        const myArray = [
          1,


          2,



          3,
        ];
      `,
      output: `
        const myArray = [
          1,
          2,
          3,
        ];
      `,
    },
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
        const nestedArray = [
          1,

          2, [
          1,
          2,

          3,
          ],
          3,
        ];
      `,
      output: `
        const nestedArray = [
          1,
          2, [
          1,
          2,
          3,
          ],
          3,
        ];
      `,
    },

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
const fn = () => ([
true,

'in an array, not function',

false,
]);
      `,
      output: `
const fn = () => ([
true,
'in an array, not function',
false,
]);
      `,
    },


  ],
});
