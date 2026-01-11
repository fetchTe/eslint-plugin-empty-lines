import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  MID_INLINE_SOFT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['function'] as never;

// most cases should be coved
ruleTester.run('function', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const arrow = () => {
          const a = 1;
          return a;
        }
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const a = 1;

          return a;
        }
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
        function test() {
          const a = 1;


          return a;
        }
      `,
    },

    // white space empty
    {
      options: [{ max: 1, whiteSpaceIsEmpty: true }],
      code: `
        function test() {
          const a = 1;
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, whiteSpaceIsEmpty: false }],
      code: `
        function test() {
          const a = 1;
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, whiteSpaceIsEmpty: false }],
      code: `
        function test() {
          const a = 1;
          
          
          
          
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, whiteSpaceIsEmpty: false }],
      code: `
        function test() {
          
          
          const a = 1;
          
          
          
          return a;
          
          
        }
      `,
    },


    {
      // only within function, ignore all else
      options: [{ max: 1 }],
      code: `
        class MyClass {
          constructor() {
            this.value = 1;

            return this.value;
          }



          myMethod() {
            let x = 10;

            return x;
          }
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function loopTest() {
          for (let i = 0; i < 5; i++) {
            const result = i * 2;

            console.log(result);
          }
        }
      `,
    },


    {
      // valid space not within function
      options: [{ max: 0 }],
      code: `
const fn = () => true;



      `,
    },

    {
      // valid space in array not function
      options: [{ max: 0 }],
      code: `
const fn = () => ([
true,


'technically in an array, not function',


false,
]);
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
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        function funkyFunction() {
          const groovyVar = 1;
          const radArray = [
  'ArrayExpression in BlockStatement',


  true,
];


          return groovyVar;
        }
      `,
      output: `
        function funkyFunction() {
          const groovyVar = 1;
          const radArray = [
  'ArrayExpression in BlockStatement',

  true,
];

          return groovyVar;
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
          data: { count: 2, max: 0 },
        },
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
      ],
      code: `
        function righteousFunk() {
          let jamminVar = 1;


          for (let i = 0; i < 10; i++) {
            ++jamminVar;
            const inAFunk = (icount) => {


              return icount + i;

            }


            jamminVar = inAFunk(i);
          }

          return jamminVar;
        }
      `,
      output: `
        function righteousFunk() {
          let jamminVar = 1;
          for (let i = 0; i < 10; i++) {
            ++jamminVar;
            const inAFunk = (icount) => {
              return icount + i;
            }
            jamminVar = inAFunk(i);
          }
          return jamminVar;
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
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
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
function stellarExample() {
  const radVar = 1;


  return radVar;
}


const dynomiteFunctions = () => {


  const inner = (x = 10) => {


    return x * 10;
  };
  return inner(1);
};


// fail: as the fn body is a BlockStatement with an ArrayExpression
const groovyFn = () => {
  const notOk = [
    'im an ArrayExpression, in a BlockStatement',


    false,
  ];
  return notOk[1];
};
      `,
      output: `
function stellarExample() {
  const radVar = 1;

  return radVar;
}


const dynomiteFunctions = () => {

  const inner = (x = 10) => {

    return x * 10;
  };
  return inner(1);
};


// fail: as the fn body is a BlockStatement with an ArrayExpression
const groovyFn = () => {
  const notOk = [
    'im an ArrayExpression, in a BlockStatement',

    false,
  ];
  return notOk[1];
};
      `,
    },


    {
      options: [{ max: 0, inline: '\n  // yo, tom, clean up your damn code\n  ' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');


  return res;
}
      `,
      output: `
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');
  // yo, tom, clean up your damn code
  return res;
}
      `,
    },

  ],


});
