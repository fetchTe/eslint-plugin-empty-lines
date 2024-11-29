import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './rule';
import tsParser from '@typescript-eslint/parser';
import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2024,
    parser: tsParser,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});
// stops silly ts from complainin'
const thePlug = plugin.rules['ts-interface-declaration'] as never;


ruleTester.run('ts-interface-declaration', thePlug, {
  valid: [
    {
      options: [{ max: 1 }],
      code: `
interface PirateShip {
  shipName: string;

  captain: string;

  crewSize: number;

  treasureChest: string[];

  cannons: number;
}
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
interface PirateShip {
  shipName: string;
  captain: string;
  crewSize: number;
  treasureChest: string[];
  cannons: number;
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
interface PirateShip {
  shipName: string;

  captain: string;

  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
      `,
      output: `
interface PirateShip {
  shipName: string;
  captain: string;
  crewSize: number;
  treasureChest: string[];
  cannons: number;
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
interface SpaceShip extends PirateShip {
  fuelType: string;

  lasers: number;

}

      `,
      output: `
interface SpaceShip extends PirateShip {
  fuelType: string;
  lasers: number;
}

      `,
    },


  ],


});
