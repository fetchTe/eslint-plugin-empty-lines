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
  // for generator
  languageOptions: { ecmaVersion: 2021 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['function-declaration'] as never;
ruleTester.run('function-declaration', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `

function formatName(firstName, lastName) {
    return lastName ? [firstName,
    // this is not the fucntion body
    lastName].join(' ') : firstName;
}

      `,
    },

    {
      options: [{ max: 2 }],
      code: `

function* generateNumbers() {
    let i = 0;

    while (true) {


        yield i++;
    }

}


      `,
    },

    {
      options: [{ max: 1 }],
      code: `

function imSoTiredOfWritingTheseTest(yes=true) {

  return yes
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
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,

    // this is part of the FunctionDeclaration

    joe].join(' ') : yo;
}

`,
      output: `
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,
    // this is part of the FunctionDeclaration
    joe].join(' ') : yo;
}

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
          data: { count: 2, max: 1 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `

function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {


        yield i;


    }


}

`,
      output: `

function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {

        yield i;

    }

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

function addItUpToSome(x, y) {

    return x + y;
}

`,
      output: `

function addItUpToSome(x, y) {
    return x + y;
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

async function fetchDollars(gold) {

  const response = await fetch(gold);

  return await response.text();
}

`,
      output: `

async function fetchDollars(gold) {
  const response = await fetch(gold);
  return await response.text();
}

`,
    },



    ],
});




