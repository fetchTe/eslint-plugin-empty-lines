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
const thePlug = plugin.rules['for'] as never;

ruleTester.run('for', thePlug, {
  valid: [

    // -------------------------------------------------------------------------
    // @id::for
    // -------------------------------------------------------------------------
    {
      options: [{ max: 0 }],
      code: `
        const arrow = () => {
          for (let i = 0; i < 420; i++) {
            const item = i;
          }
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const arrow = () => {
          for (let i = 0; i < 420; i++) {

            const item = i;
          }
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const arrow = () => {
          for (let i = 0; i < 420; i++) {
            const item = i;

          }
        }
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
        const arrow = () => {
          for (let i = 0; i < 420; i++) {


            const item = i;


          }
        }
      `,
    },


    // -------------------------------------------------------------------------
    // @id::for...of
    // -------------------------------------------------------------------------
    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            console.log(value);

          }
        }
      `,
    },
    // whitespace empty lines
    {
      options: [{ max: 0, isWhiteSpaceEmpty: false }],
      code: `
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            
            
            console.log(value);
          }
        }`,
    },


    // -------------------------------------------------------------------------
    // @id::for...in statement
    // -------------------------------------------------------------------------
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
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        const forPeace = () => {
          let ipeace = 0;
          for (let i = 0; i < 420; i++) {


            ipeace = i + ipeace;
          }

          return ipeace;
        }
      `,
      output: `
        const forPeace = () => {
          let ipeace = 0;
          for (let i = 0; i < 420; i++) {

            ipeace = i + ipeace;
          }

          return ipeace;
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
      ],
      code: `
        const forHate = () => {
          const ihate = [1, 2, 3];
          for (const hate of ihate) {
            console.log(hate);


          }

          return null;
        }
      `,
      output: `
        const forHate = () => {
          const ihate = [1, 2, 3];
          for (const hate of ihate) {
            console.log(hate);
          }

          return null;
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
        const forLove = () => {
          const ilove = { a: 1, b: 2, c: 3 };

          for (const love in ilove) {


            console.log("love: " + ilove[key]);
          }
          return true;
        }
      `,
      output: `
        const forLove = () => {
          const ilove = { a: 1, b: 2, c: 3 };

          for (const love in ilove) {

            console.log("love: " + ilove[key]);
          }
          return true;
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
          data: { count: 2, max: 0 },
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
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      // @id::3:239
      code: `
        const forAll = () => {
          const ilove = { a: 1, b: 2, c: 3 };
          const ihate = [1, 2, 3];
          for (const hate of ihate) {
            console.log("hate: " + hate);

            for (const love in ilove) {


              console.log("love: " + ilove[love]);

              for (let i = 0; i < 3; i++) {
                console.log("me  : " + i);

              }

              break
            }

          }

          return true;
        }
      `,
      output: `
        const forAll = () => {
          const ilove = { a: 1, b: 2, c: 3 };
          const ihate = [1, 2, 3];
          for (const hate of ihate) {
            console.log("hate: " + hate);
            for (const love in ilove) {
              console.log("love: " + ilove[love]);
              for (let i = 0; i < 3; i++) {
                console.log("me  : " + i);
              }
              break
            }
          }

          return true;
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
          data: { count: 4, max: 0 },
        },
      ],
      code: `
        const forIsBefore = () => {
          for (let i = 0; i < 420; i++) {


            const item = i;




          }
        }
      `,
      output: `
        const forIsBefore = () => {
          for (let i = 0; i < 420; i++) {
            const item = i;
          }
        }
      `,
    },


  ],

});
