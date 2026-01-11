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
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {

      console.log(rollerCoaster[i][j]);
    }

  }
};
`,
      output: `
const forLoopMyForLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {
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
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};
`,
      output: `
const forLoopMyLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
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
      ],
      code: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {


      console.log(item[i]);
    }
  }
};
`,
      output: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {

      console.log(item[i]);
    }
  }
};
`,
    },


  ],

});
