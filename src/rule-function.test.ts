import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['function'] as never;

// most cases should be coved
ruleTester.run('function', thePlug, {
  valid: [
    {
      code: `
        const arrow = () => {
          const a = 1;
          return a;
        }
      `,
      options: [{ max: 0 }],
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
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      code: `
        function test() {
          const a = 1;
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      code: `
        function test() {
          const a = 1;
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      code: `
        function test() {
          const a = 1;
          
          
          
          
          
          return a;
        }
      `,
    },
    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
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
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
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
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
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
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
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

  ],


});
