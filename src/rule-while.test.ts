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
const thePlug = plugin.rules['while'] as never;

ruleTester.run('while', thePlug, {
  valid: [
    {
      options: [{ max: 1 }],
      code: `
        function whizBangLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);

            i++;
          }
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
let i = 0;
do {
  console.log(i);

  i++;
} while (i < 5);
      `,
    },
    // whitespace empty lines
    {
      options: [{ max: 0, isWhiteSpaceEmpty: false }],
      code: `
        function spaceLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            
            
            i++;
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
        function bumpyLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);


            i++;
          }


        }
      `,
      output: `
        function bumpyLoop() {
          let i = 0;
          while (i < 5) {
            console.log(i);

            i++;
          }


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
      ],
      code: `
let doThe = 0;
do {

  console.log('dew: ' + i);

  i++;
} while (i < 5);
`,
      output: `
let doThe = 0;
do {
  console.log('dew: ' + i);
  i++;
} while (i < 5);
`,
    },

    // whitespace non-empty lines
    {
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        function whitespaceWobble() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            
            i++;
          }
        }
      `,
      output: `
        function whitespaceWobble() {
          let i = 0;
          while (i < 5) {
            console.log(i);
            
            i++;
          }
        }
      `,
    },


    {
      options: [{ max: 1}],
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
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);


      x--;
    } while(x > 7);


    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

      `,
      output: `
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      x--;
    } while(x > 7);

    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

      `,
    },


  ],


});
