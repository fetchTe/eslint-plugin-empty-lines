import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './_utils_';
import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2020 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['import'] as never;

ruleTester.run('import', thePlug, {
  valid: [
    // No empty lines within the import statements
    {
      options: [{ max: 0 }],
      code: `
        import { useTests } from 'mod';
        import './styles.css';
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
        import {
          useTests,
          ok,
          jack,
        } from 'mod';
        import './styles.css';
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        import {

          useTests,

          ok,

          jack,

        } from 'mod';
        import './styles.css';
      `,
    },

    // Empty lines outside
    {
      options: [{ max: 0 }],
      code: `
        import Test from 'test';

        import {
          useTests,
          ok,
          jack,
        } from 'mod';


        function MyTest() {
          return true
        }
      `,
    },


    // ImportExpression
    {
      options: [{ max: 0 }],
      code: `
        function MyTest() {
          import('mod');
          return true
        }
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
        function MyTest() {
          import(

            'mod'
          );
          return true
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
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        import {
          useTests,


          ohNo,
          // comment
          // are 
          // ok


        } from 'radModule';
        import './styles.css';

        function MyTest() {
          return true
        }
      `,
      output: `
        import {
          useTests,
          ohNo,
          // comment
          // are 
          // ok
        } from 'radModule';
        import './styles.css';

        function MyTest() {
          return true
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
      ],
      code: `
        function MyTest() {
          import(


          'groovyModule'


          );
          return true
        }
      `,
      output: `
        function MyTest() {
          import(
          'groovyModule'
          );
          return true
        }
      `,
    },


  ],
});
