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
const thePlug = plugin.rules['jsx-element'] as never;


ruleTester.run('jsx-element', thePlug, {


  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const JsxMyXsj = () => {
        return (<div>
          <h1>test</h1>
        </div>)
      };
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
      const MyXsj = (<div>
          <h1>test</h1>
        </div>);
      `,
    },

    {
      options: [{ max: 0 }],
      code: `
      const MyXsj = <div>
          <h1>test</h1>
        </div>
      `,
    },

    {
      options: [{ max: 0 }],
      code: `
      const JsxMyXsj = () => {
        return (


        <div>
          <h1>test</h1>
        </div>


        )
      };

      `,
    },

  ],

  invalid: [

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const JsxMyXsj = (props) => {
        return <div>

          <h1>{props.title}</h1>

        </div>
      };
      `,
      output: `
      const JsxMyXsj = (props) => {
        return <div>
          <h1>{props.title}</h1>
        </div>
      };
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
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const XsjMyJsx = (props) => {
        // @note -> the () are part of the ReturnStatement not JSXStatment
        return (
          <div>

            <h1>

              {props.title}
            </h1>
          </div>

        );
      };
      `,
      output: `
      const XsjMyJsx = (props) => {
        // @note -> the () are part of the ReturnStatement not JSXStatment
        return (
          <div>
            <h1>
              {props.title}
            </h1>
          </div>

        );
      };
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
      ],
      code: `
function SrlyL3gal() {
  return (
    <

      >
    <h1>

    Is This Even Legal? I'd FragIt.


    </h1>
    <

      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    <

      >
    <h1>
    Is This Even Legal? I'd FragIt.
    </h1>
    <

      /

        >
  );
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
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const EatMyLines = () =>
        <div

        ><h1>I Eat Lines Only</h1>
        </div

        >;
      `,
      output: `
      const EatMyLines = () =>
        <div
        ><h1>I Eat Lines Only</h1>
        </div
        >;
      `,
    },


    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
function CustomMyJsx() {
  return (
    <Custom>


      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
      `,
      output: `
function CustomMyJsx() {
  return (
    <Custom>

      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
      `,
    },



  ],

});
