import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './_utils_';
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
const thePlug = plugin.rules['function-parameters'] as never;

ruleTester.run('function-parameters', thePlug, {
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
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function harem(
          baron,

          karen
        ) {
          const a = 1;
          return a;
        }
      `,
      output: `
        function harem(
          baron,
          karen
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
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        function baron(karen, harem

        ) {
          const a = karen;
          return a + harem;
        }
      `,
      // not pretty but not worthing adding extra fix logic
      output: `
        function baron(karen, harem
        ) {
          const a = karen;
          return a + harem;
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
        const heron = (
          baron,


          karen
        ) => {
          const a = 1;
          return a;
        }
      `,
      output: `
        const heron = (
          baron,

          karen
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
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        const baron =


        (
          harem,


          karen
        ) => {
          const a = 1;
          return a;
        }
      `,
      output: `
        const baron =
        (
          harem,
          karen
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
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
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
        const runinOnFumes = (
          baron,

          harem,

          karen = 3,

          heron = 4,


          thanosSnap = 5
        ) => {
          const a = baron;

          return a + harem;
        }
      `,
      output: `
        const runinOnFumes = (
          baron,
          harem,
          karen = 3,
          heron = 4,
          thanosSnap = 5
        ) => {
          const a = baron;

          return a + harem;
        }
      `,
    },
  ],

});
