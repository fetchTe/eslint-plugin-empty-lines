/* eslint-disable @stylistic/max-len */
/* eslint-disable @stylistic/no-multiple-empty-lines */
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
    ecmaVersion: 2018,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['jsx-closing'] as never;


// -----------------------------------------------------------------------------
// hard inline tests (max=-1 -> nothing else matters we inline everything)
// -----------------------------------------------------------------------------
ruleTester.run('jsx-closing', thePlug, {
  valid: [],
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
          data: { count: 5, max: -1 },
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



            <p>Limit is exceeded here.</p>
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
          </>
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


    {
      options: [{ max: -1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

        />
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

/>
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              />
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },

    // whiteSpaceIsEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', whiteSpaceIsEmpty: false,
        },
      ],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              /

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },


    // whiteSpaceIsEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', whiteSpaceIsEmpty: false,
        },
      ],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
const NoHands =
        <>

          <h2>No Hands!</h2>
        <

                                                                              /

                                                                              >;
      `,
      output: `
const NoHands =
        <>

          <h2>No Hands!</h2>
        </>;
      `,
    },


    // whiteSpaceIsEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', whiteSpaceIsEmpty: true,
        },
      ],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              /

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

/

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },


  ],
});


// -----------------------------------------------------------------------------
// soft inline tests (kinda pointless to  use inline with max above 0, nonetheless)
// -----------------------------------------------------------------------------
ruleTester.run('jsx-closing', thePlug, {
  valid: [],
  invalid: [

    {
      options: [{ max: 1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 1 },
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

        </div
        >)
      };
      `,
    },

    {
      options: [{ max: 2, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 3, max: 2 },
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


          <h1>Too many line breaks2</h1

          >

        </div

        >)
      };
      `,
    },

    {
      options: [{ max: 3, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 4, max: 3 },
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

          >Too many line breaks3<


          /h1>

        </div

        >)
      };
      `,
    },

    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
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
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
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
      options: [{ max: 1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div


        >;`,
      output: `
      const TooManyLines = () => <div><h1>Too many line breaks</h1></div
        >;`,
    },


    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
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
      options: [{ max: 0, inline: ''}],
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
      options: [{ max: 1, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
      function FragmentedTooMuch() {
        return (
          <>


            <p>Limit is exceeded here.</p>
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
      options: [{ max: 0, inline: ''}],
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
      options: [{ max: 0, inline: ''}],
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


    /**                                                                   @fragments
@desc: fragments
***                                                                           */
    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

        />
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },
    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

/>
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },
    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              />
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },

    // whiteSpaceIsEmpty should make a diff
    {
      options: [
        {
          max: 0, inline: '', whiteSpaceIsEmpty: false,
        },
      ],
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              /

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },


    // whiteSpaceIsEmpty should make a diff
    {
      options: [
        {
          max: 0, inline: '', whiteSpaceIsEmpty: false,
        },
      ],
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
const NoHands =
        <>

          <h2>No Hands!</h2>
        <

                                                                              /

                                                                              >;
      `,
      output: `
const NoHands =
        <>

          <h2>No Hands!</h2>
        </>;
      `,
    },


    // whiteSpaceIsEmpty should make a diff
    {
      options: [
        {
          max: 0, inline: '', whiteSpaceIsEmpty: true,
        },
      ],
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

                                                                              /

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },

    {
      options: [{ max: 0, inline: ''}],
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
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

/

                                                                              >
        );
      `,
      output: `
      const InlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        </>
        );
      `,
    },


  ],
});


// -----------------------------------------------------------------------------
// non-inline but left-padded
// -----------------------------------------------------------------------------
ruleTester.run('jsx-closing', thePlug, {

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
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      const TooManyLines = () => {
        return (<div>


          <h1>2wo many line breaks</h1>

        </div


        >)
      };
      `,
      output: `
      const TooManyLines = () => {
        return (<div>


          <h1>2wo many line breaks</h1>

        </div

        >)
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
      ],
      code: `
      const AbsolutelyNone = () => {
        return <div><p>No breaks allowed!</p></

        div>
      };
      `,
      output: `
      const AbsolutelyNone = () => {
        return <div><p>No breaks allowed!</p></
        div>
      };
      `,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const OverLimit = () =>

        <div>


          <h3>Empty Lines Driving Me Mad</h3>
        <
        /
        div


        >;
      `,
      output: `
      const OverLimit = () =>

        <div>


          <h3>Empty Lines Driving Me Mad</h3>
        <
        /
        div
        >;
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
      function FragmentedTooMuch() {
        return (
          <>


            <p>Limit is exceeded here.</p>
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
      function AnotherExcess() {

        return (<section>

          <h1>Clean up those lines.</h1

          >
        <

        /section>);
      }
      `,
      output: `
      function AnotherExcess() {

        return (<section>

          <h1>Clean up those lines.</h1
          >
        <
        /section>);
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
      ],
      code: `
      const NoInlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <

        />
        );
      `,
      output: `
      const NoInlineSpace = () =>
        (
        <>

          <h2>No more gaps!</h2>
        <
        />
        );
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  </

    >;
`,
      output: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  </
    >;
`,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const NoSpaceForLife = () => <>
          <h1>Why Dont You Do What I Want You To Do</h1>
        </

          >;
`,
      output: `
      const NoSpaceForLife = () => <>
          <h1>Why Dont You Do What I Want You To Do</h1>
        </
          >;
`,
    },


  ],
});


ruleTester.run('jsx-closing', thePlug, {

  valid: [
    // inline
    {
      options: [{ max: 0, inline: ''}],
      code: `
      const KeepItSingle = () => {
        return (<div>

          <h1>Hello, World!</h1>

        </div>)
      };
      `,
    },
    {
      options: [{ max: 1, inline: ''}],
      code: `
      function NoEmptyLinesHere() {
        return <div
          class=".test"
        >
          <p>Text without line breaks</p>
        </div>
      }
      `,
    },
    {
      options: [{ max: 2, inline: ''}],
      code: `
      const JustEnough = () => (
        <div
          class=".test"
        >

          <h2>Single line break allowed</h2>

        </div>
      );
      `,
    },


    // non-inline
    {
      options: [{ max: 0, inline: false}],
      code: `
      const KeepItSingle = () => {
        return (<div>

          <h1>Hello, World!</h1>

        </div>)
      };
      `,
    },
    {
      options: [{ max: 1, inline: false}],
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
      options: [{ max: 2, inline: false}],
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
          data: { count: 1, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const InlineForced = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Negative One: Less Than None (all forcibly inlined)</h2
          >
        </div

        >);
      };
      `,
      output: `
      const InlineForced = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Negative One: Less Than None (all forcibly inlined)</h2>
        </div>);
      };
      `,
    },


    {
      options: [{ max: 0, inline: ''}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const TooManyLinesWithInline = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Letter of the Law (all culpable lawbreakers are inlined)</h2
          >
        </div

        >);
      };
      `,
      output: `
      const TooManyLinesWithInline = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Letter of the Law (all culpable lawbreakers are inlined)</h2
          >
        </div>);
      };
      `,
    },


    {
      options: [{ max: 0}],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  <

  />;
`,
      output: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  <
  />;
`,
    },


    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const NoInline = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Book Definition</h2
          >
        </div

        >);
      };
      `,
      output: `
      const NoInline = () => {
        return (<div>

          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Book Definition</h2
          >
        </div
        >);
      };
      `,
    },



    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const NoInline = () => {
        return (<div>
          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Gut Definition</h2
          >
        </div
        >);
      };
      `,
      output: `
      const NoInline = () => {
        return (<div>
          <h1>How Many Is Too Many?</h1>
          <h2>Zero: By the Gut Definition</h2>
        </div>);
      };
      `,
    },


    {
      options: [{ max: -1, inline: '\t'}],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
\t\tconst InlineForcedPlusTabs = () =>
\t\t\t<h1>Tim 3:16—All Scripture is God-breathed and spaced, not tabbed.<
\t\t\t\t/h1
\t\t
\t\t\t\t>;\n`,
      output: `
\t\tconst InlineForcedPlusTabs = () =>
\t\t\t<h1>Tim 3:16—All Scripture is God-breathed and spaced, not tabbed.<\t/h1\t>;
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
\t\tconst InlineForcedPlusTabs = () => <h1>John 3:16—For God So Loved the World, that he gave his only begotten Tab key<
\t\t\t\t/h1
\t\t
\t\t\t\t>;\n`,
      output: `
\t\tconst InlineForcedPlusTabs = () => <h1>John 3:16—For God So Loved the World, that he gave his only begotten Tab key</h1>;
`,
    },



    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  </

    >;
`,
      output: `
const NoSpaceForLife = () => <>
    <h1>Why Dont You Do What I Want You To Do</h1>
  </>;
`,
    },
    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const NoSpaceForLife = () => <>
          <h1>Why Dont You Do What I Want You To Do</h1>
        </

          >;
`,
      output: `
      const NoSpaceForLife = () => <>
          <h1>Why Dont You Do What I Want You To Do</h1>
        </>;
`,
    },

  ],
});
