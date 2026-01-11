import globals from 'globals';
import esLint from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsLint from 'typescript-eslint';
import pluginImport from 'eslint-plugin-import';
import pluginPreferArrowFns from 'eslint-plugin-prefer-arrow-functions';
import pluginStylistic from '@stylistic/eslint-plugin';

// globs
const GLOB_TS = ['{src,app,test,_test_}/**/*.ts'];
const GLOB_IGNORE = ['node_modules/*', 'dist/*', '**/tmp', '**/testBin'];

const LANGUAGE_OPTIONS = {
  globals: {
    ...globals.browser,
    ...globals.node,
  },
  ecmaVersion: 2023,
  sourceType: 'module',
};

const TYPESCRIPT_CONFIG = {
  files: GLOB_TS,
  plugins: {
    'import': pluginImport,
    'import/parsers': tsParser,
    'prefer-arrow-functions': pluginPreferArrowFns,
    '@stylistic': pluginStylistic,
  },
  languageOptions: {
    ...LANGUAGE_OPTIONS,
    parser: tsParser,
    parserOptions: {
      project: './tsconfig.json',
    },
  },
  settings: {
    'import/parsers': {
      '@typescript-eslint/parser': ['.ts'],
    },
    'import/resolver': {
      // You will also need to install and configure the TypeScript resolver
      // See also https://github.com/import-js/eslint-import-resolver-typescript#configuration
      typescript: true,
      node: true,
    },
  },
  rules: {
    ...pluginImport.configs.typescript.rules,
    'no-duplicate-imports': 'off',
    'no-unneeded-ternary': 'warn',
    'linebreak-style': ['warn', 'unix'],

    'curly': ['warn', 'all'],
    '@stylistic/object-curly-newline': ['warn', {
      ObjectExpression: { consistent: true, multiline: true, minProperties: 3 },
      ObjectPattern: { consistent: true, multiline: true, minProperties: 3 },
      ImportDeclaration: 'always',
      ExportDeclaration: 'always',
    }],

    'semi': 'off',
    '@stylistic/no-extra-semi': ['error'],
    '@stylistic/semi': ['warn', 'always'],
    '@stylistic/semi-spacing': ['warn', { after: true, before: false }],
    '@stylistic/semi-style': ['warn', 'last'],
    '@stylistic/no-confusing-arrow': ['warn', { allowParens: true, onlyOneSimpleParam: true }],

    'indent': 'off',
    '@stylistic/indent': ['warn', 2, {
      VariableDeclarator: 'first',
      offsetTernaryExpressions: true,
      ArrayExpression: 1,
      ObjectExpression: 1,
      ImportDeclaration: 1,
      MemberExpression: 1,
      outerIIFEBody: 'off'
    }],

    'quotes': 'off',
    '@stylistic/quotes': ['warn', 'single', { allowTemplateLiterals: true }],
    '@stylistic/quote-props': ['warn', 'consistent-as-needed'],

    'prefer-arrow-functions/prefer-arrow-functions': ['warn', {singleReturnOnly: true}],

    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      caughtErrorsIgnorePattern: '^_',
      ignoreRestSiblings: true,
      args: 'none',
    }],

    '@typescript-eslint/no-unused-expressions': ['error', {
      allowShortCircuit: true,
    }],
    // perfer types since they are stricter than interfaces
    //  - can't accidentally redeclare and merge types
    //  - pass an object with more properties than the type defines
    '@typescript-eslint/consistent-type-definitions': ['warn', 'type'],

    // '@stylistic/array-bracket-newline': ['warn', { multiline: true }],
    '@stylistic/array-bracket-newline': ['warn', 'consistent'],
    '@stylistic/array-bracket-spacing': ['warn', 'never', { arraysInArrays: true, singleValue: false }],
    '@stylistic/array-element-newline': ['warn', { consistent: true, multiline: true, minItems: 5 }],
    '@stylistic/arrow-parens': ['warn', 'as-needed'],
    '@stylistic/brace-style': ['warn', '1tbs', { allowSingleLine: true }],
    '@stylistic/comma-dangle': ['warn', 'always-multiline'],
    '@stylistic/comma-spacing': ['warn', { before: false, after: true }],
    '@stylistic/comma-style': ['warn', 'last'],
    '@stylistic/computed-property-spacing': ['error', 'never', { enforceForClassMembers: true }],
    '@stylistic/function-paren-newline': ['warn', 'multiline'],
    '@stylistic/keyword-spacing': ['warn', { before: true }],
    '@stylistic/multiline-ternary': ['warn', 'always-multiline'],
    '@stylistic/no-extra-parens': ['error', 'functions'],
    '@stylistic/no-floating-decimal': ['error'],
    '@stylistic/no-mixed-operators': ['error'],
    '@stylistic/no-mixed-spaces-and-tabs': ['error', 'smart-tabs'],
    '@stylistic/no-multi-spaces': ['warn', {exceptions: {VariableDeclarator: true, ImportDeclaration: true}}],
    '@stylistic/no-multiple-empty-lines': ['warn', { max: 2, maxEOF: 2, maxBOF: 0 }],
    '@stylistic/no-tabs': ['error'],
    '@stylistic/no-trailing-spaces': ['warn', { ignoreComments: true }],
    '@stylistic/no-whitespace-before-property': ['error'],
    '@stylistic/rest-spread-spacing': ['error', 'never'],
    '@stylistic/space-before-function-paren': ['warn', { anonymous: 'always', named: 'never', asyncArrow: 'always' }],
    '@stylistic/type-annotation-spacing': ['warn', { before: false, after: true }],
    '@stylistic/type-generic-spacing': ['warn'],
    '@stylistic/type-named-tuple-spacing': ['warn'],
    '@stylistic/wrap-iife': ['error', 'any'],
    '@stylistic/wrap-regex': 'warn',
    '@stylistic/object-property-newline': ['warn', {allowAllPropertiesOnSameLine: true}],
    '@stylistic/max-statements-per-line': ['warn', { max: 1, ignoredNodes: ['BreakStatement', 'IfStatement'] }],
    '@stylistic/one-var-declaration-per-line': ['error', 'initializations'],
    '@stylistic/nonblock-statement-body-position': ['error', 'below'],
    '@stylistic/linebreak-style': ['error', 'unix'],
    '@stylistic/max-len': ['warn', { tabWidth: 2, ignoreComments: true, code: 100 }],
    '@stylistic/arrow-spacing': ['warn', { before: true, after: true  }],
    '@stylistic/operator-linebreak': ['warn', 'before'],
    '@stylistic/space-unary-ops': ['error', {words: true, nonwords: false}],
    '@stylistic/space-infix-ops': ['warn', { int32Hint: false }],
    '@stylistic/spaced-comment': ['warn', 'always', { exceptions: ['*', '-'] }],
    '@stylistic/space-before-blocks': ['warn', 'always'],
    '@stylistic/template-curly-spacing': ['warn', 'never'],
    '@stylistic/switch-colon-spacing': ['warn', {after: true, before: false}],
    '@stylistic/yield-star-spacing': ['warn', {before: false, after: true}],
    // '@stylistic/space-in-parens': ['warn',"never", { "exceptions": ["()"] } ],
    // https://eslint.style/rules/default/padding-line-between-statements
    '@stylistic/padding-line-between-statements': [
      'warn',
      { blankLine: 'never', prev: 'function-overload', next: 'function'},
      {blankLine: 'always', prev: '*', next: ['enum', 'interface'] }
    ],


    // https://github.com/import-js/eslint-plugin-import
    'import/no-amd': 'error',
    'import/no-unused-modules': ['warn', {ignoreExports: ['./src/index.ts'],  unusedExports: true, ignoreUnusedTypeExports: true}],
    // not really working
    // https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/no-unassigned-import.md
    'import/no-unassigned-import': ['off',  {allow: ['**/*.css']}],
    'import/export': 'error',
    'import/no-anonymous-default-export': ['error', {
      allowArray: false,
      allowArrowFunction: false,
      allowAnonymousClass: false,
      allowAnonymousFunction: false,
      allowCallExpression: true,
      allowNew: false,
      allowLiteral: false,
      allowObject: false
    }],
    'import/first': 'error',
    'import/unambiguous': 'error',
    'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
    'import/no-nodejs-modules': 'off',
    'import/no-named-as-default-member': 'warn',
    'import/no-named-as-default': 'warn',
    'import/no-empty-named-blocks': 'error',
    'import/no-dynamic-require': 'error',
    'import/no-duplicates': ['error'],
    'import/no-cycle': 'error',
    'import/no-self-import': 'error',
    'import/group-exports': 'off',
    'import/exports-last': 'off',
    'import/order': ['warn', {
      alphabetize: {order: 'asc', caseInsensitive: true},
      groups: [
        'builtin',
        'external',
        'internal',
        'parent',
        'sibling',
        'index',
        'object',
        'type'
      ]
    }]

  },
};


const RECOMMENDED_CONFIGS = [
  esLint.configs.recommended,
  ...tsLint.configs.recommended.map(config => {
    return {
      ...config,
      files: GLOB_TS,
    };
  }),
  ...tsLint.configs.stylistic.map(config => {
    return {
      ...config,
      files: GLOB_TS,
    };
  }),
];

const ESLINT_CONFIG = [
  { ignores: GLOB_IGNORE },
  ...RECOMMENDED_CONFIGS,
  TYPESCRIPT_CONFIG,
];


// eslint-disable-next-line no-undef
process.env.ESLINT_DEBUG && console.log(ESLINT_CONFIG);

export default ESLINT_CONFIG;
