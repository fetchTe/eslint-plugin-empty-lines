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
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['for'] as never;

// most cases should be coved
ruleTester.run('for', thePlug, {
  valid: [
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
          let icount = 0;
          for (let i = 0; i < 420; i++) {


            icount = i + icount;
          }

          return icount;
        }
      `,
      output: `
        const forPeace = () => {
          let icount = 0;
          for (let i = 0; i < 420; i++) {

            icount = i + icount;
          }

          return icount;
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
        const forWar = () => {
          let icount = 0;
          for (let i = 0; i < 420; i++) {



            icount = i + icount;
          }

          return icount;
        }
      `,
      output: `
        const forWar = () => {
          let icount = 0;
          for (let i = 0; i < 420; i++) {
            icount = i + icount;
          }

          return icount;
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


// for in
ruleTester.run('for', thePlug, {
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
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function test() {
          const obj = { a: 1, b: 2 };
          for (const key in obj) {
            console.log(key, obj[key]);



            // More code inside loop
          }
        }
      `,
      output: `
        function test() {
          const obj = { a: 1, b: 2 };
          for (const key in obj) {
            console.log(key, obj[key]);

            // More code inside loop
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
        function test() {
          const obj = { a: 1, b: 2 };



          for (const key in obj) {



            console.log(key, obj[key]);
          }
        }
      `,
      output: `
        function test() {
          const obj = { a: 1, b: 2 };



          for (const key in obj) {
            console.log(key, obj[key]);
          }
        }
      `,
    },

  ],

});

// for of
ruleTester.run('for', thePlug, {
  valid: [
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
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            console.log(value);


          }
        }
      `,
      output: `
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            console.log(value);

          }
        }
      `,
    },

    {
      // whitespace non-empty
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            console.log(value);
            
            

          }
        }
      `,
      output: `
        function test() {
          const iterable = [1, 2, 3];
          for (const value of iterable) {
            console.log(value);
            
          }
        }
      `,
    },

  ],
});
