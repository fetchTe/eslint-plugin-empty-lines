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
const thePlug = plugin.rules['return-statement'] as never;

ruleTester.run('return-statement', thePlug, {
  valid: [
    {
      code: `
        const funkyFuncA = () => {
          return {
            test: 1
          }
        }
      `,
      options: [{ max: 0 }],
    },
    {
      code: `
        const groovinFuncB = () => {
          return [
            true
          ]
        }
      `,
      options: [{ max: 0 }],
    },
    {
      code: `
        const radFuncC = () => {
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
        const stellarFuncC = () => {
          return (

            true
          )
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        const neatoFuncC = () => {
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
      code: `
        const returnThatRoyalFern = () => {
          return ({

            that: 'is',

            what: 'she',

            said: 'to me'

          })
        }
      `,
      output: `
        const returnThatRoyalFern = () => {
          return ({
            that: 'is',
            what: 'she',
            said: 'to me'
          })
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
        const soIBoughtAChristmasFern = () => {
          return (

            true
          )
        }
      `,
      output: `
        const soIBoughtAChristmasFern = () => {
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
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
const cuzBostonFernsSux = () => {


  return {

    nephrolepis: true,
    get thatFern() {
      return [
        false


      ];
    },
  };


};
        `,
      output: `
const cuzBostonFernsSux = () => {


  return {
    nephrolepis: true,
    get thatFern() {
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
