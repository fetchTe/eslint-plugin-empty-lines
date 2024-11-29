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
  languageOptions: { ecmaVersion: 2020 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['logical-expression'] as never;


ruleTester.run('logical-expression', thePlug, {
  valid: [
    {
      options: [{ max: 0, inline: true}],
      code: `
const isLoggedIn = true;
const hasAdminRole = false;
const canAccessAdminPanel = isLoggedIn && hasAdminRole; 
      `,
    },

    {
      options: [{ max: 1, inline: true}],
      code: `
const isLoggedIn = true;
const hasAdminRole = false;
const canAccessAdminPanel = isLoggedIn

&& hasAdminRole; 
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      code: `
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser && hasCompletedTutorial) || hasPremiumSubscription;
      `,
    },

    {
      options: [{ max: 2, inline: true}],
      code: `
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser

  && hasCompletedTutorial)


  || hasPremiumSubscription;
`,
    },

  ],


  invalid: [
    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser

  && hasCompletedTutorial)


  || hasPremiumSubscription;
`,
      output: `
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser && hasCompletedTutorial) || hasPremiumSubscription;
`,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
const isLoggedIn = true;
const hasAdminRole = false;
const canAccessAdminPanel = isLoggedIn


      && hasAdminRole;
`,
      output: `
const isLoggedIn = true;
const hasAdminRole = false;
const canAccessAdminPanel = isLoggedIn && hasAdminRole;
`,
    },

    {
      options: [{ max: 1, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn



  || hasAdminRole;

`,
      output: `
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn
  || hasAdminRole;

`,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
      ],
      code: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1

           + 2;


           const radVar = dynomiteVar


           && dynomiteVar;

           radVar


           && console.log(dynomiteVar);

           const groovyVar = funkyArg


           ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
      output: `
        function righteousBinary(funkyArg = null) {
          const dynomiteVar = 1

           + 2;


           const radVar = dynomiteVar && dynomiteVar;

           radVar && console.log(dynomiteVar);

           const groovyVar = funkyArg ?? dynomiteVar;

          return dynomiteVar;
        }
      `,
    },


  ],

});
