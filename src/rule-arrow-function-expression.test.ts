/* eslint-disable @stylistic/indent */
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
const thePlug = plugin.rules['arrow-function-expression'] as never;

ruleTester.run('arrow-function-expression', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const arrow = () => {
          const a = 1;
          return a;
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const arrow = () => {
          const a = 1;

          return a;
        }
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
        const arrow = () => {
          const a = 1;


          return a;
        }
      `,
    },

    // white space empty tests
    {
      options: [{ max: 1, whiteSpaceIsEmpty: true }],
      code: `
        const arrow = () => {
          const a = 1;
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, whiteSpaceIsEmpty: false }],
      code: `
        const arrow = () => {
          const a = 1;
          
          
          
          return a;
        }
      `,
    },

    // white space empty tests
    {
      options: [{ max: 1, whiteSpaceIsEmpty: true }],
      code: `
        const arrow = () => {
          const a = 1;
\t\t\t\t\t
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, whiteSpaceIsEmpty: false }],
code: `
  const arrow = () => {
    const a = 1;
\t\t\t\t\t
\t\t\t\t\t
\t\t\t\t\t
    return a;
  }
`,
    },

    // nested arrow functions
    {
      options: [{ max: 1 }],
      code: `
        const outer = () => {
          const inner = () => {
            const x = 1;

            return x;
          };
          return inner();
        }
      `,
    },

    // arrow function in array methods
    {
      options: [{ max: 1 }],
      code: `
        const arr = [1, 2, 3].map((num) => {
          const doubled = num * 2;

          return doubled;
        });
      `,
    },

    // ignore regular functions
    {
      options: [{ max: 0 }],
      code: `
        function regular() {
          const x = 1;


          return x;
        }
      `,
    },

    // arrow function returning array
    {
      options: [{ max: 1 }],
      code: `
        const arrow = () => ([
          1,
          2,
          3
        ]);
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
      ],
      code: `
        // ArrowFunctionExpression targets the entire expression
        // unlike the /function rule which only targets the BlockStatement
        const arrow = () => ([
          1,


          2,

          3
        ]);
      `,
      output: `
        // ArrowFunctionExpression targets the entire expression
        // unlike the /function rule which only targets the BlockStatement
        const arrow = () => ([
          1,
          2,
          3
        ]);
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
        const arrow = () => {
          const pharaoh = 1;


          return pharaoh;
        }
      `,
      output: `
        const arrow = () => {
          const pharaoh = 1;

          return pharaoh;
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
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        const nested = () => {
          const sparrow = () => {
            const x = 1;


            return x;
          };


          return sparrow();
        }
      `,
      output: `
        const nested = () => {
          const sparrow = () => {
            const x = 1;
            return x;
          };
          return sparrow();
        }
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
        const sombrero = [1, 2, 3].map((num) => {
          const arrow = num * 2;


          return arrow;
        });
      `,
      output: `
        const sombrero = [1, 2, 3].map((num) => {
          const arrow = num * 2;

          return arrow;
        });
      `,
    },

    {
      options: [{ max: 0, whiteSpaceIsEmpty: true }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        const marrow = () => {
          const arrow = 1;
          
          return arrow;
        }
      `,
      output: `
        const marrow = () => {
          const arrow = 1;
          return arrow;
        }
      `,
    },
  ],
});
