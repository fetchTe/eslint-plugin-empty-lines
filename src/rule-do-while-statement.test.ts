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
const thePlug = plugin.rules['do-while-statement'] as never;


ruleTester.run('do-while-statement', thePlug, {
  valid: [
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
          do {
            console.log(i);
            
            
            
            i++;
          } while (i < 5);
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
          let doYo = 0;
          do {
            
            console.log('do the dew: ' + i);
            
            
            i++;
          } while (i < 5);
        }
      `,
      output: `

        function whitespaceWobble() {
          let doYo = 0;
          do {
            
            console.log('do the dew: ' + i);
            
            i++;
          } while (i < 5);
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
      ],
      code: `
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      
      // isWhiteSpaceEmpty: false -> (default) -> so this is valid
      
      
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

      
      // isWhiteSpaceEmpty: false -> (default) -> so this is valid
      
      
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
