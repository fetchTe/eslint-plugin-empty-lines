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
const thePlug = plugin.rules['object-expression'] as never;

ruleTester.run('object-expression', thePlug, {
  valid: [
    // Object expression with allowed empty lines
    {
      code: `
        const radObject = {
          a: 1,

          b: 2,
        };
      `,
      options: [{ max: 1 }],
    },

    // Object expression with no empty lines
    {
      code: `
        const groovyObject = {
          a: 1,
          b: 2,
        };
      `,
      options: [{ max: 0 }],
    },

    //  Nested object expressions
    {
      options: [{ max: 0 }],
      code: `
        const righteousObject = {
          a: 1,
          nested: {
            c: 3,
            d: 4,
          },
          b: 2,
        };
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        const jamminObject = {
          a: 1,
          nested: {
            c: 3,

            d: 4,
          },

          b: 2,
        };
      `,
    },

  ],


  invalid: [
    // Object expression with too many empty lines
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        const boogieObject = {
          a: 1,


          b: 2,
        };
      `,
      output: `
        const boogieObject = {
          a: 1,

          b: 2,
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
      ],
      code: `
        const dynomiteObject = {
          a: 1,


          b: 2,
        };
      `,
      output: `
        const dynomiteObject = {
          a: 1,
          b: 2,
        };
      `,
    },

    // Nested object expressions with too many empty lines at different levels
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
    const funkyObject = {
      a: 1,


      nested: {
        c: 3,


        d: 4,
      },
      b: 2,
    };
  `,
      output: `
    const funkyObject = {
      a: 1,

      nested: {
        c: 3,

        d: 4,
      },
      b: 2,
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
          data: { count: 2, max: 0 },
        },

      ],
      code: `
    const farOutObject = {
      a: 1,


      nested: {
        c: 3,


        d: 4,
      },
      b: 2,
    };
  `,
      output: `
    const farOutObject = {
      a: 1,
      nested: {
        c: 3,
        d: 4,
      },
      b: 2,
    };
  `,
    },


    // Empty lines at the beginning and end of object expressions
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
    const groovyObject = {

      a: 1,
      b: 2,

    };
  `,
      output: `
    const groovyObject = {
      a: 1,
      b: 2,
    };
  `,
    },


  ],
});
