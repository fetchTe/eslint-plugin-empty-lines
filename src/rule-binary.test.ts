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
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['binary'] as never;

// -----------------------------------------------------------------------------
// doc rules
// -----------------------------------------------------------------------------
ruleTester.run('binary', thePlug, {
  valid: [],

  invalid: [

    // handles multiple binary expressions with extra newlines in between.
    {
      name: 'doc1',

      options: [{max: 0}],
      errors: [
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
      ],

      code: `
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)

      >>> shift 

      || butMaybe;`,
      output: `
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)
      >>> shift 
      || butMaybe;`,
    },


    {
      name: 'doc2',
      options: [{ max: 1}],
      errors: [
        { messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
        { messageId: MID_DEFAULT, data: { count: 2, max: 1 } },
      ],
      code: `
      const radicalBinary = (isVariable = 1) => isVariable


        > 3 ? 1


        + isVariable : isVariable;
`,
      output: `
      const radicalBinary = (isVariable = 1) => isVariable

        > 3 ? 1

        + isVariable : isVariable;
`,
    },

    {
      name: 'doc3',
      options: [{max:0, inline: ' '}],
      errors: [
        {messageId: MID_INLINE_SOFT, data: {count: 1, max: 0}},
        {messageId: MID_INLINE_SOFT, data: {count: 1, max: 0}},
      ],

      code: `
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2)

      ^ ((t - 1) >> 2)

      ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};
`,
      output: `
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2) ^ ((t - 1) >> 2) ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};
`,
    },


    {
      name: 'doc4',
      options: [{ max: -1, inline: ''}],
      errors: [
        {messageId: MID_INLINE_HARD, data: {count: 10, max: 0}},
      ],
      code: `
const negativeNotNancy = (n = 0) => {
    return ~(
        ((n | 0x1F)

         << 2)

        ^ ((n & 0xFF) >> 1)
        ^ ((n ^ 0xF)
           | 0x1F)
        ^ (n

           >>> 2)
    ) + 1;
};
`,
      output: `
const negativeNotNancy = (n = 0) => {
    return ~(((n|0x1F)<<2)^((n&0xFF)>>1)^((n^0xF)|0x1F)^(n>>>2))+1;
};
`,
    },

  ],

});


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
           || a;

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


           || a;

          return a;
        }
      `,
    },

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
           || a;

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


           || a;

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
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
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
      options: [{ max: 0}],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
const pleaseDontEatMyLoc = (thanosSnap = 0) => {
  const loc = thanosSnap



  && 1;


  return loc;
};

`,
      output: `
const pleaseDontEatMyLoc = (thanosSnap = 0) => {
  const loc = thanosSnap
  && 1;


  return loc;
};

`,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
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
      options: [{max:-1, inline: ' '}],
      errors: [
        {messageId: MID_INLINE_HARD, data: {count: 4, max: 0}},
      ],

      code: `
const tooTrue = (t = 10) => {

  return !!(((t + 1) << 2)

      ^ ((t - 1) >> 2)

      ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};
`,
      output: `
const tooTrue = (t = 10) => {

  return !!(((t + 1) << 2) ^ ((t - 1) >> 2) ^ ((t * 2) | 4) ^ ((t / 2) & 4));
};
`,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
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


           || dynomiteVar;

          return dynomiteVar;
        }
      `,
      output: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1 + 2;


           const radVar = dynomiteVar && dynomiteVar;

           radVar && console.log(dynomiteVar);

           const groovyVar = funkyArg || dynomiteVar;

          return dynomiteVar;
        }
      `,
    },

    // Empty lines around binary expressions inside a function, exceeding the maximum
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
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
          messageId: MID_DEFAULT,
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
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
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


           || dynomiteVar;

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
           || dynomiteVar;

          return dynomiteVar;
        }
      `,
    },


    // handles multiple binary expressions with extra newlines in between.
    {
      options: [{max: 0}],
      errors: [
        {messageId: MID_DEFAULT, data: {count: 2, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 3, max: 0}},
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


    {
      options: [{max: 0}],
      errors: [
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
        {messageId: MID_DEFAULT, data: {count: 1, max: 0}},
      ],

      code: `
const theFourthWallIsZero = (i4 = 4) =>
  i4 - ((((i4 + true)

    * Math.PI ^ (i4 - false) * Math.E)

          & ((i4

              << 2)

          ^ (i4 >> 2))
          & ((i4

              | i4) ^ (i4

              & i4)))

  % 5 || i4);

`,
      output: `
const theFourthWallIsZero = (i4 = 4) =>
  i4 - ((((i4 + true)
    * Math.PI ^ (i4 - false) * Math.E)
          & ((i4
              << 2)
          ^ (i4 >> 2))
          & ((i4
              | i4) ^ (i4
              & i4)))
  % 5 || i4);

`,
    },

  ],

});

