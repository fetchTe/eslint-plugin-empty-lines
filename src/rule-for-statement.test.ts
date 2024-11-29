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
const thePlug = plugin.rules['for-statement'] as never;

ruleTester.run('for-statement', thePlug, {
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
