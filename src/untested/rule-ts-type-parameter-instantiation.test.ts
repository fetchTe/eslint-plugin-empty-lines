import {
  RuleTester,
} from 'eslint';
import plugin from '../index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['_ts-type-parameter-instantiation'] as never;

ruleTester.run('ts-type-parameter-instantiation', thePlug, {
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
