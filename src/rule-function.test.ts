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
        function test() {
          const a = 1;
          const bb = [
  'ArrayExpression in BlockStatement',


  true,
];


          return a;
        }
      `,
      output: `
        function test() {
          const a = 1;
          const bb = [
  'ArrayExpression in BlockStatement',

  true,
];

          return a;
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
      ],
      code: `
        function test() {
          let a = 1;


          for (let i = 0; i < 10; i++) {
            ++a;


            a = a + i;
          }


          return a;
        }
      `,
      output: `
        function test() {
          let a = 1;

          for (let i = 0; i < 10; i++) {
            ++a;

            a = a + i;
          }

          return a;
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
      ],
      code: `
        function test() {
          let a = 1;
          for (let i = 0; i < 10; i++) {
            ++a;


            a = a + i;
          }


          return a;
        }
      `,
      output: `
        function test() {
          let a = 1;
          for (let i = 0; i < 10; i++) {
            ++a;
            a = a + i;
          }
          return a;
        }
      `,
    },


    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],

      code: `

const fn = () => {

  return true
};

`,
      output: `

const fn = () => {
  return true
};

`,
    },

    // params not included
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],

      code: `

const fn = (a,



b,



c) => {

  return true
};

`,
      output: `

const fn = (a,



b,



c) => {
  return true
};

`,
    },


    {
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        class MyClass {
          constructor() {
            this.value = 1;
            
            
            
            
            console.log(this.value);
          }
          
          
          
          
          
          myMethod() {
            let x = 10;


            return x;
          }
        }
      `,
      output: `
        class MyClass {
          constructor() {
            this.value = 1;
            
            console.log(this.value);
          }
          
          
          
          
          
          myMethod() {
            let x = 10;

            return x;
          }
        }
      `,
    },

    {
      // white space is non-empty
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
      ],
      code: `
        class MyClass {
          constructor() {
            this.value = 1;
            
            
            
            
            console.log(this.value);
          }
          
          
          
          
          
          myMethod() {
            let x = 10;


            return x;
          }
        }
      `,
      output: `
        class MyClass {
          constructor() {
            this.value = 1;
            
            
            
            
            console.log(this.value);
          }
          
          
          
          
          
          myMethod() {
            let x = 10;

            return x;
          }
        }
      `,
    },


    // handle nested function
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
        function nestedFunctions() {
          function inner() {
            const x = 10;


            return x;
          }


          return inner();
        }
      `,
      output: `
        function nestedFunctions() {
          function inner() {
            const x = 10;

            return x;
          }

          return inner();
        }
      `,
    },


    // handle nested function
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 0 },
        },
      ],
      code: `
        function nestedFunctions() {
          function inner() {
            const x = 10;



            return x;
          }
          function innerAlt() {
            const x = 10;


            return x;
          }




          return inner() + innerAlt();
        }
      `,
      output: `
        function nestedFunctions() {
          function inner() {
            const x = 10;
            return x;
          }
          function innerAlt() {
            const x = 10;
            return x;
          }
          return inner() + innerAlt();
        }
      `,
    },

    // handle nested function
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 0 },
        },
      ],
      code: `
        const nestedFunctions = () => {
          function inner() {
            const x = 10;



            return x;
          }
          function innerAlt() {
            const x = 10;


            return x;
          }




          return inner() + innerAlt();
        }
      `,
      output: `
        const nestedFunctions = () => {
          function inner() {
            const x = 10;
            return x;
          }
          function innerAlt() {
            const x = 10;
            return x;
          }
          return inner() + innerAlt();
        }
      `,
    },


    {
      options: [{ max: 2 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 6, max: 2 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 8, max: 2 },
        },
      ],
      code: `
        const arrow = () => {






          const a = 1;
          return a;








        }
      `,
      output: `
        const arrow = () => {


          const a = 1;
          return a;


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
function example() {
  const a = 1;


  return a;
}


const nestedFunctions = () => {


  const inner = (x = 10) => {


    return x * 10;
  };
  return inner(1);
};


// fail: as the fn body is a BlockStatement with an ArrayExpression
const fn = () => {
  const notOk = [
    'im an ArrayExpression, in a BlockStatement',


    false,
  ];
  return bb[1];
};
      `,
      output: `
function example() {
  const a = 1;

  return a;
}


const nestedFunctions = () => {

  const inner = (x = 10) => {

    return x * 10;
  };
  return inner(1);
};


// fail: as the fn body is a BlockStatement with an ArrayExpression
const fn = () => {
  const notOk = [
    'im an ArrayExpression, in a BlockStatement',

    false,
  ];
  return bb[1];
};
      `,
    },

  ],
});
