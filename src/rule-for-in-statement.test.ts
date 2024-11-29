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
const thePlug = plugin.rules['for-in-statement'] as never;

ruleTester.run('for-in-statement', thePlug, {
  valid: [
    // for...in statement
    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const obj = { a: 1, b: 2 };
          let sum = 0;

          for (const key in obj) {
            sum += obj[key];
          }

          return sum;
        }
      `,
    },
    // No empty lines inside for...in
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const obj = { a: 1, b: 2 };
          let sum = 0;
          for (const key in obj) {
            sum += obj[key];
          }
          return sum;
        }
      `,
    },


  ],


  invalid: [

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        let str = ''
        for (const key in { i: 1, love: 2, foo: 3 }) {
          str += (key + ';')

        }
      `,
      output: `
        let str = ''
        for (const key in { i: 1, love: 2, foo: 3 }) {
          str += (key + ';')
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
      ],
      code: `
        let loop = ''
        for (const key in { me: 1, right: 1, round: 1}) {

          loop += key;

          loop += ';';

        }
      `,
      output: `
        let loop = ''
        for (const key in { me: 1, right: 1, round: 1}) {
          loop += key;
          loop += ';';
        }
      `,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function forIn() {
          const obj = { a: 1, b: 2 };
          for (const key in obj) {
            console.log(key);



            // a comment of loops
            for (const loopDeLoop in obj) {
              // its a roller coaster

              console.log(loopDeLoop);
            }
          }
        }
      `,
      output: `
        function forIn() {
          const obj = { a: 1, b: 2 };
          for (const key in obj) {
            console.log(key);

            // a comment of loops
            for (const loopDeLoop in obj) {
              // its a roller coaster

              console.log(loopDeLoop);
            }
          }
        }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        function florin() {


          for (const key in { a: 1, b: 2 }) {



            console.log(key);
          }
        }
      `,
      output: `
        function florin() {


          for (const key in { a: 1, b: 2 }) {
            console.log(key);
          }
        }
      `,
    },

  ],

});
