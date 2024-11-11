// eslint-disable-next-line @stylistic/object-curly-newline
import {getEmbedMeta} from './_macro_' with { type: 'macro'};
import arrayRule from './rule-array';
import arrayAssignmentRule from './rule-array-assignment';
import binaryRule from './rule-binary';
import classRule from './rule-class';
import conditionalRule from './rule-conditional';
import exportRule from './rule-export';
import forRule from './rule-for';
import functionRule from './rule-function';
import functionParamsRule from './rule-function-params';
import ifRule from './rule-if';
import importRule from './rule-import';
import objectRule from './rule-object';
import objectAssignmentRule from './rule-object-assignment';
import programRule from './rule-program';
import returnRule from './rule-return';
import switchRule from './rule-switch';
import switchCaseRule from './rule-switch-case';
import tryRule from './rule-try';
import whileRule from './rule-while';

const META = getEmbedMeta();
const PLUGIN = {
  config: {},
  meta: {
    name: META.name,
    version: META.version,
  },
  rules: {
    'array': arrayRule,
    'array-assignment': arrayAssignmentRule,
    'binary': binaryRule,
    'class': classRule,
    'conditional': conditionalRule,
    'export': exportRule,
    'for': forRule,
    'function': functionRule,
    'function-params': functionParamsRule,
    'if': ifRule,
    'import': importRule,
    'object': objectRule,
    'object-assignment': objectAssignmentRule,
    'program': programRule,
    'return': returnRule,
    'switch': switchRule,
    'switch-case': switchCaseRule,
    'try': tryRule,
    'while': whileRule,
  },
};

export default PLUGIN;
