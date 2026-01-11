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
const thePlug = plugin.rules['for-of-statement'] as never;

ruleTester.run('for-of-statement', thePlug, {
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
      options: [{ max: 0, whiteSpaceIsEmpty: false }],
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
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      let str = ''
      for (const key of ['i', 'love', 'the', 'zoo']) {
        str += (key + ';')

      }
    `,
      output: `
      let str = ''
      for (const key of ['i', 'love', 'the', 'zoo']) {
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
      for (const key of ['me', 'right', 'round']) {

        loop += key;

        loop += ';';

      }
    `,
      output: `
      let loop = ''
      for (const key of ['me', 'right', 'round']) {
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
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      function forOf() {
        const arr = ['a', 'b'];
        for (const key of arr) {
          console.log(key);



          // a comment of loops
          for (const loopDeLoop of arr) {
            // its a roller coaster

            console.log(loopDeLoop);
          }


        }
      }
    `,
      output: `
      function forOf() {
        const arr = ['a', 'b'];
        for (const key of arr) {
          console.log(key);

          // a comment of loops
          for (const loopDeLoop of arr) {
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


        for (const key of ['a', 'b']) {



          console.log(key);
        }
      }
    `,
      output: `
      function florin() {


        for (const key of ['a', 'b']) {
          console.log(key);
        }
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
      options: [{ max: 1, whiteSpaceIsEmpty: true }],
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
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {

      console.log(loopDeLoop);
    }

  }
};
`,
      output: `
const forLoopMyForLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {
      console.log(loopDeLoop);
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
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};
`,
      output: `
const forLoopMyLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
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
  for (let i = 0; i < rollerCoaster.length; i++) {
    // not inside the for-of scope




    for (const loopDeLoop of rollerCoaster[i]) {


      console.log(loopDeLoop);
    }
  }
};
`,
      output: `
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (let i = 0; i < rollerCoaster.length; i++) {
    // not inside the for-of scope




    for (const loopDeLoop of rollerCoaster[i]) {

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
