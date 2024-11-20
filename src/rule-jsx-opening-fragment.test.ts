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
const thePlug = plugin.rules['jsx-opening-fragment'] as never;

ruleTester.run('jsx-opening-fragment', thePlug, {

  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const ZeroTolerance = () => {
        return (<div><p>Keep it compact!</p></div>);
      };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const SingleBreakAllowed = () => {
        return (
          <header>

            <h1>Welcome to Single Break Zone</h1>
          </header>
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
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
      const SpacingNightmare = () =>
        (
          <



          >

            <



              >
              <p className="spacing-errors">More than one issue!</p>
            </>
          </>
        );
      `,
      output: `
      const SpacingNightmare = () =>
        (
          <

          >

            <

              >
              <p className="spacing-errors">More than one issue!</p>
            </>
          </>
        );
      `,
    },
  ],
});
