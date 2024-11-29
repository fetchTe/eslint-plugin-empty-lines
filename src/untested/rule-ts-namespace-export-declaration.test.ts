import {
  RuleTester,
} from 'eslint';
import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from '../rule';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2015 },
});

// stops silly ts from complainin'
const thePlug = plugin.rules['ts-namespace-export-declaration'] as never;

ruleTester.run('ts-namespace-export-declaration', thePlug, {
  valid: [],

  invalid: [],
});
