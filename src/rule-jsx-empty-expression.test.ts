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
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const BreakMyLine = () => {
        return <div>
          {/*

          No Breaks */}
        </div>;
      }
      `,
      output: `
      const BreakMyLine = () => {
        return <div>
          {/* No Breaks */}
        </div>;
      }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const SticksAndStones = () => {
        return <div>
          {

            /*

            break my bones

            */

          }
        </div>;
      }
      `,
      output: `
      const SticksAndStones = () => {
        return <div>
          {
            /*
            break my bones
            */
          }
        </div>;
      }
      `,
    },


    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const TrulyEmpty = () => <inside>
          {


          }
        </inside>;
      `,
      output: `
      const TrulyEmpty = () => <inside>
          {}
        </inside>;
      `,
    },

    {
      options: [{ max: 0, inline: '   ' }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const BreakMyStars = () => {
        return <div>
          {

            /*

            With Thrice The Space

            */

          }
        </div>;
      }
      `,
      output: `
      const BreakMyStars = () => {
        return <div>
          {   /*   With Thrice The Space   */   }
        </div>;
      }
      `,
    },


    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 1 },
        },
      ],
      code: `
      const MiddleBreak = () => {
        return <div>
          {/*




give me a break
               a middle break

          */}
        </div>;
      }
      `,
      output: `
      const MiddleBreak = () => {
        return <div>
          {/*

give me a break
               a middle break

          */}
        </div>;
      }
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const CmtMyCode = () => {
        return <div>

          {/*

          Messy comment

          <p>Clean thisCode</p>

          */}

        </div>;
      }
      `,
      output: `
      const CmtMyCode = () => {
        return <div>

          {/*
          Messy comment
          <p>Clean thisCode</p>
          */}

        </div>;
      }
      `,
    },

  ],

});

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
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const ExtraSpace = () => {
        return (
          <div>
            {

              42
            }
          </div>
        );
      };
      `,
      output: `
      const ExtraSpace = () => {
        return (
          <div>
            {
              42
            }
          </div>
        );
      };
      `,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const OverTheLimit = () => (
        <div>
          {/* AndTheLine */}


          {
            // Allowed single comment break


            "Too much space here"
          }
        </div>
      );
      `,
      output: `
      const OverTheLimit = () => (
        <div>
          {/* AndTheLine */}


          {
            // Allowed single comment break
            "Too much space here"
          }
        </div>
      );
      `,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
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
          messageId: 'tooManyEmptyLines',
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
          messageId: 'tooManyEmptyLines',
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
          messageId: 'tooManyEmptyLines',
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
