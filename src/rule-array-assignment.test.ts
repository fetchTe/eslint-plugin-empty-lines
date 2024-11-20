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
const thePlug = plugin.rules['array-assignment'] as never;

ruleTester.run('array-assignment', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const fn = ([
          a,
          b,
          c,
        ]) => {
          return a + b + c;
        };
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
        const fn = ([
          a,


          b,


          c,
        ]) => {
          return a + b + c;
        };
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
        const fn = ([
          a,


          b,



          c,
        ]) => {
          return a + b + c;
        };
      `,
      output: `
        const fn = ([
          a,
          b,
          c,
        ]) => {
          return a + b + c;
        };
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
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        const [
          a,


          b,



          c,
        ] = [1, 2, 3];
      `,
      output: `
        const [
          a,
          b,
          c,
        ] = [1, 2, 3];
      `,
    },


    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      (function () {
        var obj;
        for ([obj.a,


          obj.b, obj.c = d] in array);
      }());
      `,
      output: `
      (function () {
        var obj;
        for ([obj.a,

          obj.b, obj.c = d] in array);
      }());
      `,
    },


  ],
});
