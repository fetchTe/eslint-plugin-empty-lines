import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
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


    {
      name: 'doc1',
      options: [{ max: 0}],
      errors: [
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
      ],
      code: `
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {

      console.log(rollerCoaster[i][j]);
    }

  }
};
`,
      output: `
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {
      console.log(rollerCoaster[i][j]);
    }
  }
};
`,
    },

    {
      name: 'doc2',
      options: [{ max: 0, whiteSpaceIsEmpty: true }],
      errors: [
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 } },
      ],
      code: `
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};
`,
      output: `
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};
`,
    },

    {
      name: 'doc4',
      options: [{ max: 1 }],
      errors: [
        {messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
      ],
      code: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for scope (inside for-of)




    for (let i = 0; i < item.length; i++) {


      console.log(item[i]);
    }
  }
};
`,
      output: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for scope (inside for-of)




    for (let i = 0; i < item.length; i++) {

      console.log(item[i]);
    }
  }
};
`,
    },


    {
      name: 'doc3',
      options: [{ max: 1 }],
      errors: [
        {messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
        {messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
      ],
      code: `
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)


      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))


        console.log(loop);
      }
    }
  }
};
`,
      output: `
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)

      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))

        console.log(loop);
      }
    }
  }
};
`,
    },


  ],

});
