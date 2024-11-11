import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2021 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['binary'] as never;

ruleTester.run('binary', thePlug, {
  valid: [
    // No empty lines around binary expressions
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const a = 1
          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const a = 1

          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a
           && a;

           bb
           && console.log(a);

           const cc = arg
           ?? a;

          return a;
        }
      `,
    },

    {
      options: [{ max: 2 }],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a


           && a;

           bb


           && console.log(a);

           const cc = arg


           ?? a;

          return a;
        }
      `,
    },

  ],


  invalid: [
    // Empty lines around binary expressions inside a function, exceeding the maximum
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function test() {
          const a = 1


          + 2;
          return a;
        }
      `,
      output: `
        function test() {
          const a = 1
          + 2;
          return a;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function test() {
          const a = 1



          + 2;
          return a;
        }
      `,
      output: `
        function test() {
          const a = 1

          + 2;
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
          data: { count: 2, max: 0 },
        },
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
        function test(arg = null) {
          const a = 1

           + 2;


           const bb = a


           && a;

           bb


           && console.log(a);

           const cc = arg


           ?? a;

          return a;
        }
      `,
      output: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a
           && a;

           bb
           && console.log(a);

           const cc = arg
           ?? a;

          return a;
        }
      `,
    },


    // handles multiple binary expressions with extra newlines in between.
    {
      options: [{max: 0}],
      errors: [
        {messageId: 'tooManyEmptyLines', data: {count: 2, max: 0}},
        {messageId: 'tooManyEmptyLines', data: {count: 3, max: 0}},
      ],

      code: `
function a() {
  const x = 1 + 2


  + 3



  / 4;
}      
      `,
      output: `
function a() {
  const x = 1 + 2
  + 3
  / 4;
}      
      `,
    },
  ],

});
