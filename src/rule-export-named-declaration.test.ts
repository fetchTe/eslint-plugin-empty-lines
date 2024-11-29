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
const thePlug = plugin.rules['export-named-declaration'] as never;

ruleTester.run('export-named-declaration', thePlug, {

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

    {
      options: [{ max: 1 }],
      code: `
        var y = 1;
        var foo = 2;
        export {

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
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        var a = 1;
        let foo = 2;
        const bar = 3;

        export const thisIsNotIgnored =  () => {
          const a = 1;


          return a;
        }

        export {
          a,


          foo,



          bar
        };
      `,
      output: `
        var a = 1;
        let foo = 2;
        const bar = 3;

        export const thisIsNotIgnored =  () => {
          const a = 1;
          return a;
        }

        export {
          a,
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
        var you = 1;
        var foo = 2;

        export {



          you,

          foo,
        };
      `,
      output: `
        var you = 1;
        var foo = 2;

        export {

          you,

          foo,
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
