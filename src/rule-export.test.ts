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
  languageOptions: { ecmaVersion: 2015, sourceType: 'module' },
});

const thePlug = plugin.rules['export'] as never;

ruleTester.run('export', thePlug, {
  valid: [
    // Valid: Empty lines within export block are ignored
    {
      options: [{ max: 0 }],
      code: `
        function foo() {
          const a = 1;
          return a;
        }

        const y = 1;

        export {
          y,
          foo,
        };
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        function foo() {
          const a = 1;
          return a;
        }
        const y = 1;
        export {
          y,
          foo,
        };
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function foo() {
          const a = 1;
          return a;
        }
        const y = 1;
        export {

          y,

          foo,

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
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function foo() {
          const a = 1;

          return a;
        }

        const y = 1;

        export {


          y,

          foo,


        };
      `,
      output: `
        function foo() {
          const a = 1;

          return a;
        }

        const y = 1;

        export {
          y,
          foo,
        };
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
        function foo() {
          const a = 1;

          return a;
        }

        const y = 1;

        export {


          y,
          foo,
        };
      `,
      output: `
        function foo() {
          const a = 1;

          return a;
        }

        const y = 1;

        export {

          y,
          foo,
        };
      `,
    },
  ],
});


ruleTester.run('export', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        var y = 1;
        var foo = 2;
        export {
          y,
          foo
        };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        var y = 1;
        var foo = 2;
        export {
          y,

          foo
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
        var y = 1;
        var foo = 2;
        var bar = 3;



        export {
          y,


          foo,



          bar
        };
      `,
      output: `
        var y = 1;
        var foo = 2;
        var bar = 3;



        export {
          y,
          foo,
          bar
        };
      `,
    },

    // With a trailing comma and too many empty lines
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        var y = 1;
        var foo = 2;

        export {



          y,

          foo,
        };
      `,
      output: `
        var y = 1;
        var foo = 2;

        export {

          y,

          foo,
        };
      `,
    },


  ],
});


// these should be ignored since no specifer
ruleTester.run('export', thePlug, {
  valid: [
    {
      code: `
        export function namedExport() {
          const a = 1;
          return a;
        }
      `,
      options: [{ max: 0 }],
    },
    {
      options: [{ max: 1 }],
      code: `
        export function namedExport() {
          const a = 1;

          return a;
        }
      `,
    },

    {
      code: `
        export const arrowExport = () => {
          const a = 1;
          return a;
        };
      `,
      options: [{ max: 0 }],
    },


  ],

  invalid: [],
});


