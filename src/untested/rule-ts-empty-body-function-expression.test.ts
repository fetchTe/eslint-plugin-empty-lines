import {
  RuleTester,
} from 'eslint';
import plugin from '../index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['_ts-empty-body-function-expression'] as never;

ruleTester.run('ts-empty-body-function-expression', thePlug, {
  valid: [
    // -------------------------------------------------------------------------
    // a valid code/template example
    // -------------------------------------------------------------------------
    // {
    //   options: [{ max: 1 }],
    //   code: `/* valid code */ `,
    // },
  ],

  invalid: [
    // -------------------------------------------------------------------------
    // an invalid code/template example
    // -------------------------------------------------------------------------
    // {
    //   options: [{ max: 0 }],
    //   errors: [
    //     {
    //       messageId: MID_DEFAULT,
    //       data: { count: 2, max: 0 },
    //     },
    //   ],
    //   code: `/* invalid code */`,
    //   output: `/* valid code */`,
    // },
  ],
});
