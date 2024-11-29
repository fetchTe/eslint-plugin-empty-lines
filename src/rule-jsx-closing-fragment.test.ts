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
const thePlug = plugin.rules['jsx-closing-fragment'] as never;

ruleTester.run('jsx-closing-fragment', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const KeepItSingle = () => {
        return (<>

          <h1>Hello, World!</h1>

        </>)
      };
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

    // isWhiteSpaceEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', isWhiteSpaceEmpty: false,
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


    // isWhiteSpaceEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', isWhiteSpaceEmpty: false,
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


    // isWhiteSpaceEmpty should make no diff
    {
      options: [
        {
          max: -1, inline: '', isWhiteSpaceEmpty: true,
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
