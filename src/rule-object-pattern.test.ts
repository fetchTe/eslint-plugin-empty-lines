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
const thePlug = plugin.rules['object-pattern'] as never;

ruleTester.run('object-pattern', thePlug, {

  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const { a, b } = obj;
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        const {
          a,
          b,
        } = obj;
      `,
    },

    {
      code: `
        const {
          a,

          b,
        } = obj;
      `,
      options: [{ max: 1 }],
    },

    {
      code: `
        const {

          a,

          b,

        } = obj;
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
        const {
          a,


          b,
        } = obj;
      `,
      output: `
        const {
          a,

          b,
        } = obj;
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
          data: { count: 3, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const {

        a,



        b,

      } = obj;
    `,
      output: `
      const {
        a,
        b,
      } = obj;
    `,
    },

  ],
});
