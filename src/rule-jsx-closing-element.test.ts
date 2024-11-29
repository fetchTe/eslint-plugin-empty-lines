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
  languageOptions: {
    ecmaVersion: 2024,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});
// stops silly ts from complainin'
const thePlug = plugin.rules['jsx-closing-element'] as never;

ruleTester.run('jsx-closing-element', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const KeepItSingle = () => {
        return (<div>

          <h1>Hello, World!</h1>

        </div>)
      };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      function NoEmptyLinesHere() {
        return <div
          class=".test"
        >
          <p>Text without line breaks</p>
        </div
        >
      }
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const JustEnough = () => (
        <div
          class=".test"
        >

          <h2>Single line break allowed</h2>

        </div


        >
      );
      `,
    },
  ],

  invalid: [
    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
      const TooManyLines = () => {
        return (<div>


          <h1>Too many line breaks1</h1>

        </div



        >)
      };
      `,
      output: `
      const TooManyLines = () => {
        return (<div>


          <h1>Too many line breaks1</h1>

        </div>)
      };
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const TooManyLines = () => {
        return (<div>


          <h1>Too many line breaks2</h1



          >

        </div

        >)
      };
      `,
      output: `
      const TooManyLines = () => {
        return (<div>


          <h1>Too many line breaks2</h1>

        </div>)
      };
      `,
    },

    {
      options: [{ max: -1, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 4, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const TooManyLines = () => {
        return (<div

        >


          <h1

          >Too many line breaks3<




          /h1>

        </div

        >)
      };
      `,
      output: `
      const TooManyLines = () => {
        return (<div

        >


          <h1

          >Too many line breaks3< /h1>

        </div >)
      };
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
const Other = <div

>


          <h1>Too many line breaks</h1

          >

        </div


        >;
      `,
      output: `
const Other = <div

>


          <h1>Too many line breaks</h1>

        </div>;
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div


        >;
      `,
      output: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div>;
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div


        >;`,
      output: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div>;`,
    },


    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const AbsolutelyNone = () => {
        return <div><p>No breaks allowed!</p></

        div>
      };
      `,
      output: `
      const AbsolutelyNone = () => {
        return <div><p>No breaks allowed!</p></div>
      };
      `,
    },
    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 6, max: -1 },
        },
      ],
      code: `
      const OverLimit = () =>

        <

        div

        >


          <h3>Exceeded Empty Lines</h3>
        <

        /


        div

        >;
      `,
      output: `
      const OverLimit = () =>

        <

        div

        >


          <h3>Exceeded Empty Lines</h3>
        </div>;
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
      function FragmentedTooMuch() {
        return (
          <>



            <p>Limit is exceeded here.</



            p>
          </



          >
        );
      }
      `,
      output: `
      function FragmentedTooMuch() {
        return (
          <>



            <p>Limit is exceeded here.</p>
          </



          >
        );
      }
      `,
    },


    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      function AnotherExcess() {

        return (<section>

          <h1>Clean up these lines.</h1

          >
        <

        /section>);
      }
      `,
      output: `
      function AnotherExcess() {

        return (<section>

          <h1>Clean up these lines.</h1>
        </section>);
      }
      `,
    },

    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const InMyLines = () => {
        return (<section>

          <h1>Clean up those lines.</h1

          >
        <

        /section>);
      };
      `,
      output: `
      const InMyLines = () => {
        return (<section>

          <h1>Clean up those lines.</h1>
        </section>);
      };
      `,
    },

  ],
});
