import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './rule';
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
const thePlug = plugin.rules['jsx-opening-fragment'] as never;

ruleTester.run('jsx-opening-fragment', thePlug, {

  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const ZeroTolerance = () => {
        return (<><p>Keep it compact!</p></>);
      };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const SingleBreakAllowed = () => {
        return (
          <>

            <h1>Welcome to Single Break Zone</h1>
          </>
        );
      };
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const AlmostTooMuch = () => (
        <main


          className="container"
        >
          <section>
            <p>Fine-tuned spacing!</p>
          </section>
        </main>
      );
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      function Minimalist() {
        return (
          <>
            <article>
              <h2>No excess here!</h2>
            </article>
          </>
        );
      }
      `,
    },
  ],

  invalid: [


    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
        {
          messageId: MID_INLINE_HARD,
          data: { count: 1, max: -1 },
        },
      ],
      code: `
      const SpacingNightmareInlineHard = () =>
        (
          <

          >

            <


              >
              <
              >
                <p className="spacing-errors">we got issue - inline hard</p>
              </>
            </>
          </>
        );
      `,
      output: `
      const SpacingNightmareInlineHard = () =>
        (
          <>

            <>
              <>
                <p className="spacing-errors">we got issue - inline hard</p>
              </>
            </>
          </>
        );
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
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const SpacingNightmareInlineSoft = () =>
        (
          <

          >

            <


              >
              <
              >
                <p className="spacing-errors">we got issue - inline hard</p>
              </>
            </>
          </>
        );
      `,
      output: `
      const SpacingNightmareInlineSoft = () =>
        (
          <>

            <>
              <
              >
                <p className="spacing-errors">we got issue - inline hard</p>
              </>
            </>
          </>
        );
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
      const OneExtraLine = () => (
        <

        div
        className="yolo"

        >
          <

          >This should be cleaned up.</

          >
        </div

        >
      );
      `,
      output: `
      const OneExtraLine = () => (
        <

        div
        className="yolo"

        >
          <>Thisshouldbecleanedup.</

          >
        </div

        >
      );
      `,
    },
    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
      const DoubleTrouble = () => (
        <


          >
          <p className="over-spaced">Too much breathing room here.</p>
        </>
      );
      `,
      output: `
      const DoubleTrouble = () => (
        <>
          <p className="over-spaced">Too much breathing room here.</p>
        </>
      );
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
      function ExcessivelyVerbose() {
        return (
          <main>

            <

            >

              <h3

              >Too spaced out.</h3

              >
            </>
          </main>
        );
      }
      `,
      output: `
      function ExcessivelyVerbose() {
        return (
          <main>

            <>

              <h3

              >Too spaced out.</h3

              >
            </>
          </main>
        );
      }
      `,
    },
    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 3, max: -1 },
        },
      ],
      code: `
      const TripleMess = () => (
        <footer



          id="footer">

          <



          >Line discipline is lacking.</>
        </footer>
      );
      `,
      output: `
      const TripleMess = () => (
        <footer



          id="footer">

          <>Linedisciplineislacking.</>
        </footer>
      );
      `,
    },

    {
      options: [{ max: -1, inline: '' }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 2, max: -1 },
        },
      ],
      code: `
      const OverzealousGaps = () =>
        <div


          id="too-much-space">
          <


          >Trim the fat!</>
        </div>;
      `,
      output: `
      const OverzealousGaps = () =>
        <div


          id="too-much-space">
          <>Trimthefat!</>
        </div>;
      `,
    },


/**                                                                  @non-inline
@desc: non-inline
***                                                                           */
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const OneExtraLine = () => (
        <

        div
        className="yolo"

        >
          <

          >This should be cleaned up.</

          >
        </div

        >
      );
      `,
      output: `
      const OneExtraLine = () => (
        <

        div
        className="yolo"

        >
          <
          >This should be cleaned up.</

          >
        </div

        >
      );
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
      const DoubleTrouble = () => (
        <


          >
          <p className="over-spaced">Too much breathing room here.</p>
        </>
      );
      `,
      output: `
      const DoubleTrouble = () => (
        <

          >
          <p className="over-spaced">Too much breathing room here.</p>
        </>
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
      function ExcessivelyVerbose() {
        return (
          <main>

            <

            >

              <h3

              >Too spaced out.</h3

              >
            </>
          </main>
        );
      }
      `,
      output: `
      function ExcessivelyVerbose() {
        return (
          <main>

            <
            >

              <h3

              >Too spaced out.</h3

              >
            </>
          </main>
        );
      }
      `,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
      const TripleMess = () => (
        <footer



          id="footer">

          <



          >Line discipline is lacking.</>
        </footer>
      );
      `,
      output: `
      const TripleMess = () => (
        <footer



          id="footer">

          <
          >Line discipline is lacking.</>
        </footer>
      );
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
      const OverzealousGaps = () =>
        <div


          id="too-much-space">
          <


          >Trim the fat!</>
        </div>;
      `,
      output: `
      const OverzealousGaps = () =>
        <div


          id="too-much-space">
          <
          >Trim the fat!</>
        </div>;
      `,
    },
  
  ],


});