import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['class'] as never;

// most cases should be coved
ruleTester.run('class', thePlug, {
  valid: [

    {
      options: [{ max: 0 }],
      code: `
const Foo = class NamedFoo {
  constructor() {}
  whoIsThere() {
    return NamedFoo.name;
  }
}
`,
    },

    {
      options: [{ max: 1 }],
      code: `
const Foo = class NamedFoo {
  constructor() {}

  whoIsThere() {

    return NamedFoo.name;

  }
}
`,
    },
    {
      options: [{ max: 0 }],
      code: `
class NamedFoo {
  constructor() {}
  whoIsThere() {
    return NamedFoo.name;
  }
}
`,
    },
    {
      options: [{ max: 1 }],
      code: `
class NamedFoo {

  constructor() {}

  whoIsThere() {

    return NamedFoo.name;
  }
}
`,
    },


  ],


  invalid: [

    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
const WinnieTheFoo = class NamedWinnieTheFoo {


  constructor() {
    this.name = 'foo';
    this.honey = 'pot';
  }


  whoIsThere() {



    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}
`,
      output: `
const WinnieTheFoo = class NamedWinnieTheFoo {

  constructor() {
    this.name = 'foo';
    this.honey = 'pot';
  }

  whoIsThere() {

    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}
`,
    },


    {
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
      ],
      code: `
class WinnieTheWho {


  constructor() {

    this.name = 'who';
    this.honey = 'pot';

  }


  whoIsThere() {



    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    
    
    return this.honey;
  }
}
      `,
      output: `
class WinnieTheWho {

  constructor() {

    this.name = 'who';
    this.honey = 'pot';

  }

  whoIsThere() {

    return this.name;
  }

  isWhiteSpaceReallyEmpty() {
    
    return this.honey;
  }
}
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
      ],
      code: `
class WinnieThePooh {


  constructor() {
    this.name = 'pooh';

    this.honey = 'pot';
  }


  whoIsThere() {



    return this.name;
  }
}
`,
      output: `
class WinnieThePooh {
  constructor() {
    this.name = 'pooh';
    this.honey = 'pot';
  }
  whoIsThere() {
    return this.name;
  }
}
`,
    },


  ],

});
