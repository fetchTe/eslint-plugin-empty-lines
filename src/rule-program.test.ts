import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['program'] as never;


ruleTester.run('program', thePlug, {
  valid: [
    {
      options: [{ max: 10 }],
      code: `

// A program that does nothing but includes elements for each rule type

// ruleClass: a simple class definition
class TestThatTune {
  constructor(play = true) {
    this.play = play
  }

  toggle(play = !this.play) {
    this.play = play
    return this.play
  }
}

const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();


  tune.toggle();
  // ruleFor: a for loop with an empty body
  for (let i = 0; i < 10; i++) {
    // Empty body for testing ruleFor
  }

  function testFunction() {

  }
  testFunction();

  // ruleIf: an IfStatement with an empty body
  if (tune.play) {

  } else if (testFunction() && tune.play) {


  }

  if (!tune.play) {






  }

  // ruleSwitch: a switch statement with empty cases
  switch (true) {
    // Empty switch for testing ruleSwitch
    case true:
      break;


    default:

      break;
  }

  const value = 0;
  switch (value) {
    case 1:
      break;
    case 2:
      break;
    // Default block for testing ruleSwitchCase
    default:
      break;
  }

  try {
    // Empty try block for testing ruleTry
  } catch (e) {
    // Empty catch block
  } finally {


  }

  // ruleWhile: a while loop with an empty body
  let counter = 0;
  while (counter < 5) {
    // Empty body for testing ruleWhile
    counter++;
  }


}
inMyHeadAWaltzPlays()

      `,
    },

    {
      options: [{ max: 0, isWhiteSpaceEmpty: false }],
      code: `
      // A program that does nothing but includes elements for each rule type
      // ruleClass: a simple class definition
      class TestThatTune {
        constructor(play = true) {
          this.play = play
        }
        toggle(play = !this.play) {
          this.play = play
          return this.play
        }
      }
      const inMyHeadAWaltzPlays = () => {
        const tune = new TestThatTune();
        tune.toggle();
        // ruleFor: a for loop with an empty body
        for (let i = 0; i < 10; i++) {
          // Empty body for testing ruleFor
        }
        function testFunction() {
        }
        testFunction();
        // ruleIf: an IfStatement with an empty body
        if (tune.play) {
        } else if (testFunction() && tune.play) {
        }
        if (!tune.play) {
        }
        // ruleSwitch: a switch statement with empty cases
        switch (true) {
          // Empty switch for testing ruleSwitch
          case true:
            break;
          default:
            break;
        }
        const value = 0;
        switch (value) {
          case 1:
            break;
          case 2:
            break;
          // Default block for testing ruleSwitchCase
          default:
            break;
        }
        try {
          // Empty try block for testing ruleTry
        } catch (e) {
          // Empty catch block
        } finally {
        }
        // ruleWhile: a while loop with an empty body
        let counter = 0;
        while (counter < 5) {
          // Empty body for testing ruleWhile
          counter++;
        }
      }
      inMyHeadAWaltzPlays()
      `,
    },


    // whitespace empty lines
    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      code: `


// ruleClass: a simple class definition
class TestThatTune {
  constructor(play = true) {
    this.play = play
  }

  toggle(play = !this.play) {
    this.play = play
    return this.play
  }
}

const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();

  tune.toggle();
  // ruleFor: a for loop with an empty body
  for (let i = 0; i < 10; i++) {
    // Empty body for testing ruleFor
  }

  function testFunction() {

  }
  testFunction();

  // ruleIf: an IfStatement with an empty body
  if (tune.play) {

  } else if (testFunction() && tune.play) {

  }

  if (!tune.play) {

  }

  // ruleSwitch: a switch statement with empty cases
  switch (true) {
    // Empty switch for testing ruleSwitch
    case true:
      break;

    default:

      break;
  }

  const value = 0;
  switch (value) {
    case 1:
      break;
    case 2:
      break;
    // Default block for testing ruleSwitchCase
    default:
      break;
  }
  
  
  
  
  
  try {
    // Empty try block for testing ruleTry
  } catch (e) {
    // Empty catch block
  } finally {

  }

  // ruleWhile: a while loop with an empty body
  let counter = 0;
  while (counter < 5) {
    // Empty body for testing ruleWhile
    counter++;
  }

  
  
  
  
}
inMyHeadAWaltzPlays()
`,
    },


  ],

  invalid: [

    {
      options: [{ max: 0 }],
      errors: Array(15).fill({
        messageId: 'tooManyEmptyLines',
        data: { count: 1, max: 0 },
      }).concat(Array(4).fill({
        messageId: 'tooManyEmptyLines',
        data: { count: 2, max: 0 },
      })),
      code: `
// ruleClass: a simple class definition
class TestThatTune {
  constructor(play = true) {
    this.play = play
  }

  toggle(play = !this.play) {
    this.play = play
    return this.play
  }
}

const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();

  tune.toggle();
  // ruleFor: a for loop with an empty body
  for (let i = 0; i < 10; i++) {
    // Empty body for testing ruleFor
  }

  function testFunction() {

  }
  testFunction();

  // ruleIf: an IfStatement with an empty body
  if (tune.play) {

  } else if (testFunction() && tune.play) {

  }

  if (!tune.play) {

  }

  // ruleSwitch: a switch statement with empty cases
  switch (true) {
    // Empty switch for testing ruleSwitch
    case true:
      break;

    default:

      break;
  }

  const value = 0;
  switch (value) {
    case 1:
      break;
    case 2:
      break;
    // Default block for testing ruleSwitchCase
    default:
      break;
  }
  
  try {
    // Empty try block for testing ruleTry
  } catch (e) {
    // Empty catch block
  } finally {


  }


  // ruleWhile: a while loop with an empty body
  let counter = 0;
  while (counter < 5) {
    // Empty body for testing ruleWhile


    counter++;
  }


}
inMyHeadAWaltzPlays()`,
      output: `
// ruleClass: a simple class definition
class TestThatTune {
  constructor(play = true) {
    this.play = play
  }
  toggle(play = !this.play) {
    this.play = play
    return this.play
  }
}
const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();
  tune.toggle();
  // ruleFor: a for loop with an empty body
  for (let i = 0; i < 10; i++) {
    // Empty body for testing ruleFor
  }
  function testFunction() {
  }
  testFunction();
  // ruleIf: an IfStatement with an empty body
  if (tune.play) {
  } else if (testFunction() && tune.play) {
  }
  if (!tune.play) {
  }
  // ruleSwitch: a switch statement with empty cases
  switch (true) {
    // Empty switch for testing ruleSwitch
    case true:
      break;
    default:
      break;
  }
  const value = 0;
  switch (value) {
    case 1:
      break;
    case 2:
      break;
    // Default block for testing ruleSwitchCase
    default:
      break;
  }
  try {
    // Empty try block for testing ruleTry
  } catch (e) {
    // Empty catch block
  } finally {
  }
  // ruleWhile: a while loop with an empty body
  let counter = 0;
  while (counter < 5) {
    // Empty body for testing ruleWhile
    counter++;
  }
}
inMyHeadAWaltzPlays()`,

    },


  ],
});
