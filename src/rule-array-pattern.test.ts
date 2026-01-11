import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  MID_INLINE_SOFT,
} from './rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2018 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['array-pattern'] as never;

ruleTester.run('array-pattern', thePlug, {

  valid: [
    {
      options: [{ max: 0 }],
      code: `
        const arrayMe = ([
          a,
          b,
          c,
        ]) => {
          return a + b + c;
        };
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
        const arrayMe = ([
          a,


          b,


          c,
        ]) => {
          return a + b + c;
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
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 0 },
        },
      ],
      code: `
        const anArrayPattern = ([
          a,


          b,



          c,
        ]) => {
          return a + b + c;
        };
      `,
      output: `
        const anArrayPattern = ([
          a,
          b,
          c,
        ]) => {
          return a + b + c;
        };
      `,
    },

    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
        const [
          a,


          b,



          c,
        ] = [1, 2, 3];
      `,
      output: `
        const [
          a,

          b,

          c,
        ] = [1, 2, 3];
      `,
    },


    {
      options: [{ max: 0, inline: ' ' }],
      errors: [
        {messageId: MID_INLINE_SOFT, data: { count: 1, max: 0 }},
        {messageId: MID_INLINE_SOFT, data: { count: 1, max: 0 }},
      ],
      code: `
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
`,
      output: `
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([ solar, lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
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
      (function () {
        var bar;
        for ([bar.a,


          bar.b, bar.c = d] in array);
      }());
      `,
      output: `
      (function () {
        var bar;
        for ([bar.a,

          bar.b, bar.c = d] in array);
      }());
      `,
    },


    {
      name: 'doc2',
      options: [{ max: 0 }],
      errors: [
        {messageId: MID_DEFAULT, data: { count: 1, max: 0 }},
      ],
      code: `
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};
`,
      output: `
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,
    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};
`,
    },

  ],
});
