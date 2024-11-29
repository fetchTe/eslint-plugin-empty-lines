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
const thePlug = plugin.rules['conditional-expression'] as never;

ruleTester.run('conditional-expression', thePlug, {
  valid: [
    // Ternary operator - valid
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition ? value1 : value2;
          return result;
        }
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition
            ? value1
            : value2;
          return result;
        }
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        function test() {
          const result = condition ? value1
            : value2;
          return result;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const result = condition ?

            value1 : value2;

          return result;
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function test() {
          const result = condition

          ? value1

          : value2;
          return result;
        }
      `,
    },


  ],
  invalid: [
    // Ternary operator - invalid
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        function conditionalFunk() {
          const groovyResult = flyCondition ?



            funkyValue1 : radValue2;


          return groovyResult;
        }
      `,
      output: `
        function conditionalFunk() {
          const groovyResult = flyCondition ?

            funkyValue1 : radValue2;


          return groovyResult;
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
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        function righteousConditional() {
          const jamminResult = smoothCondition


            ? righteousValue1



            : dynomiteValue2;
          return jamminResult;
        }
      `,
      output: `
        function righteousConditional() {
          const jamminResult = smoothCondition
            ? righteousValue1
            : dynomiteValue2;
          return jamminResult;
        }
      `,
    },


  ],
});
