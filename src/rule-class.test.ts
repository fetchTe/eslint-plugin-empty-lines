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
      options: [{ max: 1 }],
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
const Foo = class NamedFoo {


  constructor() {}


  whoIsThere() {



    return NamedFoo.name;
  }
}
`,
      output: `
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
class NamedFoo {


  constructor() {}


  whoIsThere() {



    return NamedFoo.name;
  }
}
      `,
      output: `
class NamedFoo {

  constructor() {}

  whoIsThere() {

    return NamedFoo.name;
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
          data: { count: 2, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
      ],
      code: `
class NamedFoo {


  constructor() {}


  whoIsThere() {



    return NamedFoo.name;
  }
}
`,
      output: `
class NamedFoo {
  constructor() {}
  whoIsThere() {
    return NamedFoo.name;
  }
}
`,
    },


  ],

});
