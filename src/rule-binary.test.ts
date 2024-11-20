import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2021 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['binary'] as never;

// inline make sense here
ruleTester.run('binary', thePlug, {
  valid: [
    // No empty lines around binary expressions
    {
      options: [{ max: 0, inline: true}],
      code: `
        function test() {
          const a = 1
          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 1, inline: true}],
      code: `
        function test() {
          const a = 1

          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a
           && a;

           bb
           && console.log(a);

           const cc = arg
           ?? a;

          return a;
        }
      `,
    },

    {
      options: [{ max: 2, inline: true}],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a


           && a;

           bb


           && console.log(a);

           const cc = arg


           ?? a;

          return a;
        }
      `,
    },

  ],


  invalid: [
    // Empty lines around binary expressions inside a function, exceeding the maximum
    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
const dontEatAllMyLoc = (thanosSnap = 0, andRatatat = 1) => {
  const kool = 1

  / thanosSnap;
  return thanosSnap

    + andRatatat;
}
      `,
      output: `
const dontEatAllMyLoc = (thanosSnap = 0, andRatatat = 1) => {
  const kool = 1 / thanosSnap;
  return thanosSnap + andRatatat;
}
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function binaryBoogie() {
          const groovyVar = 1


          + 2;
          return groovyVar;
        }
      `,
      output: `
        function binaryBoogie() {
          const groovyVar = 1 + 2;
          return groovyVar;
        }
      `,
    },

    {
      options: [{ max: 1, inline: true}],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function radBinary() {
          const jamminVar = 1



          + 2;
          return jamminVar;
        }
      `,
      output: `
        function radBinary() {
          const jamminVar = 1
          + 2;
          return jamminVar;
        }
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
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
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1

           + 2;


           const radVar = dynomiteVar


           && dynomiteVar;

           radVar


           && console.log(dynomiteVar);

           const groovyVar = funkyArg


           ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
      output: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1 + 2;


           const radVar = dynomiteVar && dynomiteVar;

           radVar && console.log(dynomiteVar);

           const groovyVar = funkyArg ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
    },


    // handles multiple binary expressions with extra newlines in between.
    {
      options: [{max: 0, inline: true}],
      errors: [
        {messageId: 'tooManyEmptyLines', data: {count: 2, max: 0}},
        {messageId: 'tooManyEmptyLines', data: {count: 3, max: 0}},
      ],

      code: `
function funkyMath() {
  const stellarVar = 1 + 2


  + 3



  / 4;
}      
      `,
      output: `
function funkyMath() {
  const stellarVar = 1 + 2 + 3 / 4;
}      
      `,
    },
  ],

});


ruleTester.run('binary', thePlug, {
  valid: [
    // No empty lines around binary expressions
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const a = 1
          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const a = 1

          + 2;
          const b = 1 + 2;
          return a + b;
        }
      `,
    },

    {
      options: [{ max: 0 }],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a
           && a;

           bb
           && console.log(a);

           const cc = arg
           ?? a;

          return a;
        }
      `,
    },

    {
      options: [{ max: 2 }],
      code: `
        function test(arg = null) {
          const a = 1
           + 2;


           const bb = a


           && a;

           bb


           && console.log(a);

           const cc = arg


           ?? a;

          return a;
        }
      `,
    },

  ],


  invalid: [
    // Empty lines around binary expressions inside a function, exceeding the maximum
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function binaryBoogie() {
          const groovyVar = 1


          + 2;
          return groovyVar;
        }
      `,
      output: `
        function binaryBoogie() {
          const groovyVar = 1
          + 2;
          return groovyVar;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function radBinary() {
          const jamminVar = 1



          + 2;
          return jamminVar;
        }
      `,
      output: `
        function radBinary() {
          const jamminVar = 1

          + 2;
          return jamminVar;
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
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1

           + 2;


           const radVar = dynomiteVar


           && dynomiteVar;

           radVar


           && console.log(dynomiteVar);

           const groovyVar = funkyArg


           ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
      output: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1
           + 2;


           const radVar = dynomiteVar
           && dynomiteVar;

           radVar
           && console.log(dynomiteVar);

           const groovyVar = funkyArg
           ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
    },


    // handles multiple binary expressions with extra newlines in between.
    {
      options: [{max: 0}],
      errors: [
        {messageId: 'tooManyEmptyLines', data: {count: 2, max: 0}},
        {messageId: 'tooManyEmptyLines', data: {count: 3, max: 0}},
      ],

      code: `
function funkyMath() {
  const stellarVar = 1 + 2


  + 3



  / 4;
}      
      `,
      output: `
function funkyMath() {
  const stellarVar = 1 + 2
  + 3
  / 4;
}      
      `,
    },
  ],

});

