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
const thePlug = plugin.rules['jsx-opening'] as never;

ruleTester.run('jsx-opening', thePlug, {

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
          <h1>This should be cleaned up.</h1>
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
          <h1>This should be cleaned up.</h1>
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
        <div


          className="over-spaced">
          <p>Too much breathing room here.</p>
        </div>
      );
      `,
      output: `
      const DoubleTrouble = () => (
        <div

          className="over-spaced">
          <p>Too much breathing room here.</p>
        </div>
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
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      function ExcessivelyVerbose() {
        return (
          <main>

            <section

            >

              <h3

              >Too spaced out.</h3

              >
            </section>
          </main>
        );
      }
      `,
      output: `
      function ExcessivelyVerbose() {
        return (
          <main>

            <section
            >

              <h3
              >Too spaced out.</h3

              >
            </section>
          </main>
        );
      }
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
      const TripleMess = () => (
        <footer



          id="footer">

          <p>Line discipline is lacking.</p>
        </footer>
      );
      `,
      output: `
      const TripleMess = () => (
        <footer

          id="footer">

          <p>Line discipline is lacking.</p>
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
          <h1>Trim the fat!</h1>
        </div>;
      `,
      output: `
      const OverzealousGaps = () =>
        <div
          id="too-much-space">
          <h1>Trim the fat!</h1>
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

            <article



              className="spacing-errors">
              <p>More than one issue!</p>
            </article>
          </>
        );
      `,
      output: `
      const SpacingNightmare = () =>
        (
          <

          >

            <article

              className="spacing-errors">
              <p>More than one issue!</p>
            </article>
          </>
        );
      `,
    },
  ],
});
