import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  MID_INLINE_SOFT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2018,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['jsx'] as never;


// -----------------------------------------------------------------------------
// non-inline tests
// -----------------------------------------------------------------------------
ruleTester.run('jsx', thePlug, {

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
function ButFragMeWhy() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
      `,
      output: `
function ButFragMeWhy() {
  return (
    <>

      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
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
    <h1>Is This Even Legal? I'd FragIt.</h1>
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
    <h1>Is This Even Legal? I'd FragIt.</h1>
    <
      /
        >
  );
}
      `,
    },


  ],

});


// -----------------------------------------------------------------------------
// inline tests
// -----------------------------------------------------------------------------
ruleTester.run('jsx', thePlug, {

  valid: [
    {
      options: [{ max: 0, inline: true }],
      code: `
      const JsxMyXsj = () => {
        return (<div>
          <h1>test</h1>
        </div>)
      };
      `,
    },
    {
      options: [{ max: 0, inline: true }],
      code: `
      const MyXsj = (<div>
          <h1>test</h1>
        </div>);
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      code: `
      const MyXsj = <div>
          <h1>test</h1>
        </div>
      `,
    },

    {
      options: [{ max: 0, inline: true }],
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
      options: [{ max: 0, inline: true }],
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
      const JsxMyXsj = (props) => {
        return <div>

          <h1>{props.title}</h1>

        </div>
      };
      `,
      output: `
      const JsxMyXsj = (props) => {
        return <div> <h1>{props.title}</h1> </div>
      };
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
          <div> <h1> {props.title} </h1> </div>

        );
      };
      `,
    },

    {
      options: [{ max: 0, inline: '' }],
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
      const EatMyLines = () =>
        <div

        ><h1>I Eat Lines Only</h1>
        {/* no empty space <-> no change */}
        </div

        >;
      `,
      output: `
      const EatMyLines = () =>
        <div><h1>I Eat Lines Only</h1>
        {/* no empty space <-> no change */}
        </div>;
      `,
    },


    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
      const EatMyLines = () =>
        <div

        ><h1>I Eat Lines Only

      </h1

      >

        <

        /div

        >;
      `,
      output: `
      const EatMyLines = () =>
        <div><h1>I Eat Lines Only</h1></div>;
      `,
    },


    {
      options: [{ max: 1, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
function ButFragMeWhy() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
      `,
      output: `
function ButFragMeWhy() {
  return (
    <>
      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
function SrlyL3gal() {
  return (
    <

      >
    <h1>Is This Even Legal? I'd FragIt.</h1>
    <

      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    < >
    <h1>Is This Even Legal? I'd FragIt.</h1>
    < / >
  );
}
      `,
    },


    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
function SrlyL3gal() {
  return (
    <

      >
    <h1>Is This Even Legal? I'd FragIt.</h1>
    <

      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    <>
    <h1>Is This Even Legal? I'd FragIt.</h1>
    </>
  );
}
      `,
    },

    {
      options: [{ max: 0, inline: '' }],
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
function SrlyL3gal() {
  return (
    <

      >
    <h1>Is This Even Legal? I'd FragIt.</h1>
    <
      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    <>
    <h1>Is This Even Legal? I'd FragIt.</h1>
    <
      />
  );
}
      `,
    },

    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
function SrlyL3gal() {
  return (
    <

      >

    <

    h1

    >

    Is This Even Legal? I'd FragIt.

    </

    h1

    >

    <

      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    <><h1>Is This Even Legal? I'd FragIt.</h1></>
  );
}
      `,
    },

    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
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
function SrlyL3gal() {
  return (
    <

      >

    <

    h1

    >
    
    Is This Even Legal? I'd FragIt.
    
    </

    h1

    >

    <

      /

        >
  );
}
      `,
      output: `
function SrlyL3gal() {
  return (
    <><h1>
    
    Is This Even Legal? I'd FragIt.
    
    </h1></>
  );
}
      `,
    },

  ],

});

