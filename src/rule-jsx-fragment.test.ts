import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  // MID_INLINE_HARD,
  // MID_INLINE_SOFT,
} from './_utils_';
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
const thePlug = plugin.rules['jsx-fragment'] as never;


ruleTester.run('jsx-fragment', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const JsxMyFragment = () => {
        return (<>
          <h1>test</h1>
        </>)
      };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const MyFragment = (<

      >
          <h1>test</h1>
        </>);
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
      const MyFragment = <>
          <h1>test</h1>
        <

        />
      `,
    },

    {
      options: [{ max: 0 }],
      code: `
      const JsxMyFragment = () => {
        return (


        <>
          <h1>test</h1>
        </>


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
      const JsxMyFragment = (props) => {
        return <>

          <h1>{props.title}</h1>

        </>
      };
      `,
      output: `
      const JsxMyFragment = (props) => {
        return <>
          <h1>{props.title}</h1>
        </>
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
      const FragmentMyJsx = (props) => {
        // @note -> the () are part of the ReturnStatement not JSXStatment
        return (
          <>

            <h1>

              {props.title}
            </h1>
          </>

        );
      };
      `,
      output: `
      const FragmentMyJsx = (props) => {
        // @note -> the () are part of the ReturnStatement not JSXStatment
        return (
          <>
            <h1>
              {props.title}
            </h1>
          </>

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
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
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
        <

        ><h1>I Eat Lines Only</h1>
        </

        >;
      `,
      output: `
      const EatMyLines = () =>
        <
        ><h1>I Eat Lines Only</h1>
        </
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
function Fraggin() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
      `,
      output: `
function Fraggin() {
  return (
    <>

      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
      `,
    },


  ],
});
