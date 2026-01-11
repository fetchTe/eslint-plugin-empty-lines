import tsParser from '@typescript-eslint/parser';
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
    parser: tsParser,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});
// stops silly ts from complainin'
const thePlug = plugin.rules['ts-type-alias-declaration'] as never;


ruleTester.run('ts-type-alias-declaration', thePlug, {
  valid: [
    {
      options: [{ max: 1 }],
      code: `
const obj: {
  name: string;

  age: number;
};
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
const obj: {
  name: string;
  age: number;
};
      `,
    },

    {
      options: [{ max: 1 }],
      code: `
type ImTheType = {
  name: string;

  age: number;
};
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
type ImTheType = {
  name: string;
  age: number;
};
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
type String = true

  | false;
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
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};
      `,
      output: `
type GetYourType = {
  age: number;
  sex: string;
  location: string;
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
export type ImASubType<A, Id extends Key> = A & {
  __type__: Id;

};
`,
      output: `
export type ImASubType<A, Id extends Key> = A & {
  __type__: Id;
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
type YourType = 'age'

  | 'sex'

  | 'location';
`,
      output: `
type YourType = 'age'
  | 'sex'
  | 'location';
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
type TheirType = 'age'

  & 'sex'

  & 'location';
      `,
      output: `
type TheirType = 'age'
  & 'sex'
  & 'location';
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
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
type YourType = {

  inception: { age: number; }

             & { sex: string; }

             & { location: string; };

};
      `,
      output: `
type YourType = {
  inception: { age: number; }
             & { sex: string; }
             & { location: string; };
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
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
type YourType = {  age: number; }


  & { sex: string; }

  & { location: string; };
      `,
      output: `
type YourType = {  age: number; }
  & { sex: string; }
  & { location: string; };
      `,
    },


    {
      options: [{ max: -1, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_HARD,
          data: { count: 4, max: -1 },
        },
      ],
      code: `
type YourType = {  age: number; }


  & { sex: string; }

  & { location: string; };
      `,
      output: `
type YourType = {  age: number; } & { sex: string; } & { location: string; };
      `,
    },


    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
type YourType = {  age: number; }


  & { sex: string; }
  & { location: string; };
      `,
      output: `
type YourType = {  age: number; } & { sex: string; }
  & { location: string; };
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
      ],
      code: `
type YourType = { age: number; }

  | { sex: string; }

  | { location: string; };
      `,
      output: `
type YourType = { age: number; } | { sex: string; } | { location: string; };
      `,
    },


  ],


});
