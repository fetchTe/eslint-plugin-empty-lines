/**                                                                       @about
@warn - in ecmaVersion pre 2017, trailing commas cause parsing errors

function test(
  param1,
) {
  const a = 1;
  return a;
}


@example
***                                                                           */
import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});


// stops silly ts from complainin'
const thePlug = plugin.rules['function-params'] as never;

ruleTester.run('function-params', thePlug, {
  valid: [
    // Function parameters
    {
      options: [{ max: 0 }],
      code: `
        function test(
          param1,
          param2
        ) {
          const a = param1;
          return a + param2;
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        function test(param1, param2
        
        ) {
          const a = param1;
          return a + param2;
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const test = (
          param1,

          param2 = 2
        ) => {
          const a = param1;
          return a + param2;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        const test = (param1,

          param2 = 2,
          param3 = 3
        ) => {
          const a = param1;
          return a + param2;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        const test = (

          param1,

          param2,
          param3 = 3,

          param4 = 4,

          param5 = 5
        ) => {
          const a = param1;



          return a + param5;
        }
      `,
    },


  ],


  invalid: [
    // Function parameters
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function test(
          param1,

          param2
        ) {
          const a = 1;
          return a;
        }
      `,
      output: `
        function test(
          param1,
          param2
        ) {
          const a = 1;
          return a;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function test(param1, param2

        ) {
          const a = param1;
          return a + param2;
        }
      `,
      // not pretty but not worthing adding extra fix logic
      output: `
        function test(param1, param2
        ) {
          const a = param1;
          return a + param2;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        const test = (
          param1,


          param2
        ) => {
          const a = 1;
          return a;
        }
      `,
      output: `
        const test = (
          param1,

          param2
        ) => {
          const a = 1;
          return a;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        const test =


        (
          param1,


          param2
        ) => {
          const a = 1;
          return a;
        }
      `,
      output: `
        const test =
        (
          param1,
          param2
        ) => {
          const a = 1;
          return a;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        const test = (

          param1,

          param2,
          param3 = 3,

          param4 = 4,


          param5 = 5
        ) => {
          const a = param1;



          return a + param2;
        }
      `,
      output: `
        const test = (
          param1,
          param2,
          param3 = 3,
          param4 = 4,
          param5 = 5
        ) => {
          const a = param1;



          return a + param2;
        }
      `,
    },

  ],


});
