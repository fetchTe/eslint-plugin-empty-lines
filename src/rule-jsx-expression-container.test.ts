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
const thePlug = plugin.rules['jsx-expression-container'] as never;


ruleTester.run('jsx-expression-container', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const ZeroTolerance = () => {
        return (
          <div>
            {(() => 42)()}
          </div>
        );
      };
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const SingleBreakAllowed = () => {
        return (
          <div>
            {
              "Allowed single break"
            }
          </div>
        );
      };
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const JustEnoughRoom = () => (
        <div>
          {
            // Comment to show spacing is okay
            

            42
          }
        </div>
      );
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      function MinimalistExpression() {
        return (
          <>
            {42}
            <p>Just one break!</p>
          </>
        );
      }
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
      const ContainerYourExpression = () => {
        return (
          <div>
            {

              'the protagonist exclaimed'

            }
          </div>
        );
      };
      `,
      output: `
      const ContainerYourExpression = () => {
        return (
          <div>
            { 'the protagonist exclaimed' }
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
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const Obstructionist = () => (
        <div>
          {/*

          A comment is an EmptyExpression in an ExpressionContainer

           */}

          {
            // not today


            "decreed the antagonist, not today"
          }
        </div>
      );
      `,
      output: `
      const Obstructionist = () => (
        <div>
          {/*
          A comment is an EmptyExpression in an ExpressionContainer
           */}

          {
            // not today
            "decreed the antagonist, not today"
          }
        </div>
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
      const WayTooMuch = () => (
        <div>
          {


            "Way too many empty lines"
          }
        </div>
      );
      `,
      output: `
      const WayTooMuch = () => (
        <div>
          {
            "Way too many empty lines"
          }
        </div>
      );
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
      const ExpressionError = () => (
        <>
          {
            // Commented area



            "Spacing issue"
          }
        </>
      );
      `,
      output: `
      const ExpressionError = () => (
        <>
          {
            // Commented area

            "Spacing issue"
          }
        </>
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
      function ComplexContainer() {
        return (
          <div>
            {
              42


            }
            <p>Extra breaks removed.</p>
          </div>
        );
      }
      `,
      output: `
      function ComplexContainer() {
        return (
          <div>
            {
              42

            }
            <p>Extra breaks removed.</p>
          </div>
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
      ],
      code: `
      const InlineTooMuch = () =>
        <div>
          {

            <p>Too much space!</p>
          }
        </div>;
      `,
      output: `
      const InlineTooMuch = () =>
        <div>
          {
            <p>Too much space!</p>
          }
        </div>;
      `,
    },


  ],

});
