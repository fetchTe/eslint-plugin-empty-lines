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
      options: [{ max: 0, whiteSpaceIsEmpty: false }],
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
        {messageId: MID_DEFAULT, data: { count: 4, max: 1 } },
        {messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
      ],
      code: `
const forLoopMyLoop = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // inside the for scope (inside for-of)




    for (let i = 0; i < item.length; i++) {


      console.log(item[i]);
    }
  }
};
`,
      output: `
const forLoopMyLoop = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // inside the for scope (inside for-of)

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
        {messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
      ],
      code: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))


      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))


        console.log(loop);
      }
    }
  }
};
`,
      output: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)

    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))

      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))

        console.log(loop);
      }
    }
  }
};
`,
    },


  ],

});
