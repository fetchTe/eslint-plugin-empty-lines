import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['return'] as never;

ruleTester.run('return', thePlug, {
  valid: [
    {
      code: `
        const aa = () => {
          return {
            test: 1
          }
        }
      `,
      options: [{ max: 0 }],
    },
    {
      code: `
        const bb = () => {
          return [
            true
          ]
        }
      `,
      options: [{ max: 0 }],
    },
    {
      code: `
        const cc = () => {
          return (
            true
          )
        }
      `,
      options: [{ max: 0 }],
    },
    {
      options: [{ max: 1 }],
      code: `
        const cc = () => {
          return (

            true
          )
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const cc = () => {
          return [

            true,
            
            false,

            1,
          ]
        }
      `,
    },
  ],

  invalid: [
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
        const cc = () => {
          return (

            true
          )
        }
      `,
      output: `
        const cc = () => {
          return (
            true
          )
        }
      `,
    },

    // Checks multiple violations in same function with return statements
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
      ],
      code: `
const dd = () => {


  return {

    val: true,
    get test() {
      return [
        false


      ];
    },
  };


};
        `,
      output: `
const dd = () => {


  return {
    val: true,
    get test() {
      return [
        false
      ];
    },
  };


};
        `,
    },


  ],
});


