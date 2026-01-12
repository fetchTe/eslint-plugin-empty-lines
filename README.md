<h1>
eslint-plugin-empty-lines
<a href="https://mibecode.com">
  <img align="right" title="&#8805;95% Human Code" alt="&#8805;95% Human Code" src="https://mibecode.com/badge.svg" />
</a>
<img align="right" alt="empty space" src="https://mibecode.com/4px.svg" />
<img align="right" alt="NPM Version" src="https://img.shields.io/npm/v/eslint-plugin-empty-lines?color=white" />
</h1>


<img align="right" width="208" height="130" alt="logo" src="https://github.com/user-attachments/assets/1dfc8b6e-6f05-47b4-8bcd-cc546618924b" />


A stylistic [ESLint](https://eslint.org/) plugin designed to keep code delightfully dense or spacious by enforcing sensible limits on consecutive empty lines within functions, classes, JSX, TS, and other syntactic neighborhoods. A merciful alternative to ESLint's [`no-multiple-empty-lines`](https://eslint.org/docs/latest/rules/no-multiple-empty-lines) rule, which slashes [LOC](https://en.wikipedia.org/wiki/Source_lines_of_code) metrics and obliterates career trajectories with its scorched-earth approach to vertical spacing.

> ⊳ Includes every ESLint rule along with a few handy [options](#options) and helpers <br/>
> ⊳ [Rules](#rules) tested with [ESLint](https://eslint.org) [v9](https://eslint.org/docs/latest/use/migrate-to-9.0.0) against [ecma262/2018](https://tc39.es/ecma262/2018/) _(should work with earlier versions)_ <br/>
> ⊳ [Untested](#untested-rules) rule targets are prefixed with an underscore (`_<rule>`) <br/>

#### ▎INSTALL
```bash
# pick your poison
npm install --save-dev eslint-plugin-empty-lines
bun  add --dev eslint-plugin-empty-lines
pnpm add --save-dev eslint-plugin-empty-lines
yarn add --dev eslint-plugin-empty-lines
```

## QuickStart 

**🟢 Pass**
```js
/* eslint empty-lines/function: ["warn", {"max":1}] */
const pleaseDontEatMyLoc = (thanosSnap = 0) => {
  const loc = 1 / thanosSnap;

  return loc;
}
```
<br/>

**🔴 Fail**
```js
/* eslint empty-lines/function: ["warn", {"max":1}] */
const pleaseDontEatMyLoc = (thanosSnap = 0) => {
  const loc = 1 / thanosSnap;



  return loc;
}
```
<br/>

**🔴 Auto Fix 🟢**
```jsx
/* eslint empty-lines/jsx: ["warn", {"max":0,"inline":""}] */
const pleaseEatMyLoc = (howMany = 'Less Than None') => {

  return (<div>

    <h1>How Many Is Too Many?</h1>
    <h2>{howMany}</h2

    >
  </

    div

    >);
};

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const pleaseEatMyLoc = (howMany = 'Less Than None') => {

  return (<div><h1>How Many Is Too Many?</h1>
    <h2>{howMany}</h2>
  </div>);
};

```
<br/>


## Configuration

Add the plugin and rule to your ESLint (`eslint.config.mjs`, `.eslintrc.js`, `.eslintrc.json`, etc.)

<details>

<summary><b>Every Rule in JSON</b> <i>(click to reveal)</i> </summary>

<!-- AUTO_GEN:JSON -->
```json
{
  "empty-lines/array":                                  [1, {"max": 1}],
  "empty-lines/array-assignment":                       [1, {"max": 1}],
  "empty-lines/array-expression":                       [1, {"max": 1}],
  "empty-lines/array-pattern":                          [1, {"max": 1}],
  "empty-lines/arrow-function-expression":              [1, {"max": 1}],
  "empty-lines/binary":                                 [1, {"max": 1}],
  "empty-lines/binary-expression":                      [1, {"max": 1}],
  "empty-lines/call-expression":                        [1, {"max": 1}],
  "empty-lines/class-body":                             [1, {"max": 1}],
  "empty-lines/conditional-expression":                 [1, {"max": 1}],
  "empty-lines/do-while-statement":                     [1, {"max": 1}],
  "empty-lines/export":                                 [1, {"max": 1}],
  "empty-lines/export-named-declaration":               [1, {"max": 1}],
  "empty-lines/for":                                    [1, {"max": 1}],
  "empty-lines/for-in-statement":                       [1, {"max": 1}],
  "empty-lines/for-of-statement":                       [1, {"max": 1}],
  "empty-lines/for-statement":                          [1, {"max": 1}],
  "empty-lines/function":                               [1, {"max": 1}],
  "empty-lines/function-declaration":                   [1, {"max": 1}],
  "empty-lines/function-expression":                    [1, {"max": 1}],
  "empty-lines/function-parameters":                    [1, {"max": 1}],
  "empty-lines/if":                                     [1, {"max": 1}],
  "empty-lines/if-statement":                           [1, {"max": 1}],
  "empty-lines/import":                                 [1, {"max": 1}],
  "empty-lines/import-declaration":                     [1, {"max": 1}],
  "empty-lines/import-expression":                      [1, {"max": 1}],
  "empty-lines/logical-expression":                     [1, {"max": 1}],
  "empty-lines/object":                                 [1, {"max": 1}],
  "empty-lines/object-assignment":                      [1, {"max": 1}],
  "empty-lines/object-expression":                      [1, {"max": 1}],
  "empty-lines/object-pattern":                         [1, {"max": 1}],
  "empty-lines/program":                                [1, {"max": 1}],
  "empty-lines/return":                                 [1, {"max": 1}],
  "empty-lines/return-statement":                       [1, {"max": 1}],
  "empty-lines/switch":                                 [1, {"max": 1}],
  "empty-lines/switch-case":                            [1, {"max": 1}],
  "empty-lines/switch-statement":                       [1, {"max": 1}],
  "empty-lines/ternary":                                [1, {"max": 1}],
  "empty-lines/try":                                    [1, {"max": 1}],
  "empty-lines/try-statement":                          [1, {"max": 1}],
  "empty-lines/while":                                  [1, {"max": 1}],
  "empty-lines/while-statement":                        [1, {"max": 1}],

  "empty-lines/jsx":                                    [1, {"max": 1}],
  "empty-lines/jsx-closing":                            [1, {"max": 1}],
  "empty-lines/jsx-closing-element":                    [1, {"max": 1}],
  "empty-lines/jsx-closing-fragment":                   [1, {"max": 1}],
  "empty-lines/jsx-element":                            [1, {"max": 1}],
  "empty-lines/jsx-empty-expression":                   [1, {"max": 1}],
  "empty-lines/jsx-expression-container":               [1, {"max": 1}],
  "empty-lines/jsx-fragment":                           [1, {"max": 1}],
  "empty-lines/jsx-opening":                            [1, {"max": 1}],
  "empty-lines/jsx-opening-element":                    [1, {"max": 1}],
  "empty-lines/jsx-opening-fragment":                   [1, {"max": 1}],
  "empty-lines/jsx-spread-attribute":                   [1, {"max": 1}],

  "empty-lines/ts-interface":                           [1, {"max": 1}],
  "empty-lines/ts-interface-declaration":               [1, {"max": 1}],
  "empty-lines/ts-type":                                [1, {"max": 1}],
  "empty-lines/ts-type-alias-declaration":              [1, {"max": 1}],
  "empty-lines/ts-type-literal":                        [1, {"max": 1}],


  "empty-lines/_accessor-property":                     [1, {"max": 1}],
  "empty-lines/_assignment-expression":                 [1, {"max": 1}],
  "empty-lines/_assignment-pattern":                    [1, {"max": 1}],
  "empty-lines/_await-expression":                      [1, {"max": 1}],
  "empty-lines/_block-statement":                       [1, {"max": 1}],
  "empty-lines/_break-statement":                       [1, {"max": 1}],
  "empty-lines/_catch-clause":                          [1, {"max": 1}],
  "empty-lines/_chain-expression":                      [1, {"max": 1}],
  "empty-lines/_class-declaration":                     [1, {"max": 1}],
  "empty-lines/_class-expression":                      [1, {"max": 1}],
  "empty-lines/_continue-statement":                    [1, {"max": 1}],
  "empty-lines/_debugger-statement":                    [1, {"max": 1}],
  "empty-lines/_decorator":                             [1, {"max": 1}],
  "empty-lines/_empty-statement":                       [1, {"max": 1}],
  "empty-lines/_export-all-declaration":                [1, {"max": 1}],
  "empty-lines/_export-default-declaration":            [1, {"max": 1}],
  "empty-lines/_export-specifier":                      [1, {"max": 1}],
  "empty-lines/_expression-statement":                  [1, {"max": 1}],
  "empty-lines/_identifier":                            [1, {"max": 1}],
  "empty-lines/_import-attribute":                      [1, {"max": 1}],
  "empty-lines/_import-default-specifier":              [1, {"max": 1}],
  "empty-lines/_import-namespace-specifier":            [1, {"max": 1}],
  "empty-lines/_import-specifier":                      [1, {"max": 1}],
  "empty-lines/_labeled-statement":                     [1, {"max": 1}],
  "empty-lines/_literal":                               [1, {"max": 1}],
  "empty-lines/_member-expression":                     [1, {"max": 1}],
  "empty-lines/_meta-property":                         [1, {"max": 1}],
  "empty-lines/_method-definition":                     [1, {"max": 1}],
  "empty-lines/_new-expression":                        [1, {"max": 1}],
  "empty-lines/_private-identifier":                    [1, {"max": 1}],
  "empty-lines/_property":                              [1, {"max": 1}],
  "empty-lines/_property-definition":                   [1, {"max": 1}],
  "empty-lines/_rest-element":                          [1, {"max": 1}],
  "empty-lines/_sequence-expression":                   [1, {"max": 1}],
  "empty-lines/_spread-element":                        [1, {"max": 1}],
  "empty-lines/_static-block":                          [1, {"max": 1}],
  "empty-lines/_super":                                 [1, {"max": 1}],
  "empty-lines/_tagged-template-expression":            [1, {"max": 1}],
  "empty-lines/_template-element":                      [1, {"max": 1}],
  "empty-lines/_template-literal":                      [1, {"max": 1}],
  "empty-lines/_this-expression":                       [1, {"max": 1}],
  "empty-lines/_throw-statement":                       [1, {"max": 1}],
  "empty-lines/_unary-expression":                      [1, {"max": 1}],
  "empty-lines/_update-expression":                     [1, {"max": 1}],
  "empty-lines/_variable-declaration":                  [1, {"max": 1}],
  "empty-lines/_variable-declarator":                   [1, {"max": 1}],
  "empty-lines/_with-statement":                        [1, {"max": 1}],
  "empty-lines/_yield-expression":                      [1, {"max": 1}],

  "empty-lines/_jsx-attribute":                         [1, {"max": 1}],
  "empty-lines/_jsx-identifier":                        [1, {"max": 1}],
  "empty-lines/_jsx-member-expression":                 [1, {"max": 1}],
  "empty-lines/_jsx-namespaced-name":                   [1, {"max": 1}],
  "empty-lines/_jsx-spread-child":                      [1, {"max": 1}],
  "empty-lines/_jsx-text":                              [1, {"max": 1}],

  "empty-lines/_ts-abstract-accessor-property":         [1, {"max": 1}],
  "empty-lines/_ts-abstract-keyword":                   [1, {"max": 1}],
  "empty-lines/_ts-abstract-method-definition":         [1, {"max": 1}],
  "empty-lines/_ts-abstract-property-definition":       [1, {"max": 1}],
  "empty-lines/_ts-any-keyword":                        [1, {"max": 1}],
  "empty-lines/_ts-array-type":                         [1, {"max": 1}],
  "empty-lines/_ts-as-expression":                      [1, {"max": 1}],
  "empty-lines/_ts-async-keyword":                      [1, {"max": 1}],
  "empty-lines/_ts-big-int-keyword":                    [1, {"max": 1}],
  "empty-lines/_ts-boolean-keyword":                    [1, {"max": 1}],
  "empty-lines/_ts-call-signature-declaration":         [1, {"max": 1}],
  "empty-lines/_ts-class-implements":                   [1, {"max": 1}],
  "empty-lines/_ts-conditional-type":                   [1, {"max": 1}],
  "empty-lines/_ts-construct-signature-declaration":    [1, {"max": 1}],
  "empty-lines/_ts-constructor-type":                   [1, {"max": 1}],
  "empty-lines/_ts-declare-function":                   [1, {"max": 1}],
  "empty-lines/_ts-declare-keyword":                    [1, {"max": 1}],
  "empty-lines/_ts-empty-body-function-expression":     [1, {"max": 1}],
  "empty-lines/_ts-enum-body":                          [1, {"max": 1}],
  "empty-lines/_ts-enum-declaration":                   [1, {"max": 1}],
  "empty-lines/_ts-enum-member":                        [1, {"max": 1}],
  "empty-lines/_ts-export-assignment":                  [1, {"max": 1}],
  "empty-lines/_ts-export-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-external-module-reference":          [1, {"max": 1}],
  "empty-lines/_ts-function-type":                      [1, {"max": 1}],
  "empty-lines/_ts-import-equals-declaration":          [1, {"max": 1}],
  "empty-lines/_ts-import-type":                        [1, {"max": 1}],
  "empty-lines/_ts-index-signature":                    [1, {"max": 1}],
  "empty-lines/_ts-indexed-access-type":                [1, {"max": 1}],
  "empty-lines/_ts-infer-type":                         [1, {"max": 1}],
  "empty-lines/_ts-instantiation-expression":           [1, {"max": 1}],
  "empty-lines/_ts-interface-body":                     [1, {"max": 1}],
  "empty-lines/_ts-interface-heritage":                 [1, {"max": 1}],
  "empty-lines/_ts-intersection-type":                  [1, {"max": 1}],
  "empty-lines/_ts-intrinsic-keyword":                  [1, {"max": 1}],
  "empty-lines/_ts-literal-type":                       [1, {"max": 1}],
  "empty-lines/_ts-mapped-type":                        [1, {"max": 1}],
  "empty-lines/_ts-method-signature":                   [1, {"max": 1}],
  "empty-lines/_ts-module-block":                       [1, {"max": 1}],
  "empty-lines/_ts-module-declaration":                 [1, {"max": 1}],
  "empty-lines/_ts-named-tuple-member":                 [1, {"max": 1}],
  "empty-lines/_ts-namespace-export-declaration":       [1, {"max": 1}],
  "empty-lines/_ts-never-keyword":                      [1, {"max": 1}],
  "empty-lines/_ts-non-null-expression":                [1, {"max": 1}],
  "empty-lines/_ts-null-keyword":                       [1, {"max": 1}],
  "empty-lines/_ts-number-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-object-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-optional-type":                      [1, {"max": 1}],
  "empty-lines/_ts-parameter-property":                 [1, {"max": 1}],
  "empty-lines/_ts-private-keyword":                    [1, {"max": 1}],
  "empty-lines/_ts-property-signature":                 [1, {"max": 1}],
  "empty-lines/_ts-protected-keyword":                  [1, {"max": 1}],
  "empty-lines/_ts-public-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-qualified-name":                     [1, {"max": 1}],
  "empty-lines/_ts-readonly-keyword":                   [1, {"max": 1}],
  "empty-lines/_ts-rest-type":                          [1, {"max": 1}],
  "empty-lines/_ts-satisfies-expression":               [1, {"max": 1}],
  "empty-lines/_ts-static-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-string-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-symbol-keyword":                     [1, {"max": 1}],
  "empty-lines/_ts-template-literal-type":              [1, {"max": 1}],
  "empty-lines/_ts-this-type":                          [1, {"max": 1}],
  "empty-lines/_ts-tuple-type":                         [1, {"max": 1}],
  "empty-lines/_ts-type-annotation":                    [1, {"max": 1}],
  "empty-lines/_ts-type-assertion":                     [1, {"max": 1}],
  "empty-lines/_ts-type-operator":                      [1, {"max": 1}],
  "empty-lines/_ts-type-parameter":                     [1, {"max": 1}],
  "empty-lines/_ts-type-parameter-declaration":         [1, {"max": 1}],
  "empty-lines/_ts-type-parameter-instantiation":       [1, {"max": 1}],
  "empty-lines/_ts-type-predicate":                     [1, {"max": 1}],
  "empty-lines/_ts-type-query":                         [1, {"max": 1}],
  "empty-lines/_ts-type-reference":                     [1, {"max": 1}],
  "empty-lines/_ts-undefined-keyword":                  [1, {"max": 1}],
  "empty-lines/_ts-union-type":                         [1, {"max": 1}],
  "empty-lines/_ts-unknown-keyword":                    [1, {"max": 1}],
  "empty-lines/_ts-void-keyword":                       [1, {"max": 1}]
}
```
<!-- AUTO_GEN:JSON -->

</details>


### ▎ESLint: v9.x
```javascript
// eslint.config.mjs
import pluginEmptylines from "eslint-plugin-empty-lines";
// @note   -> there is no 'recommended' configuration export as of yet
// @common -> eslint-plugin-empty-lines/dist/index.cjs

export default [{
  // ... other configurations
  plugins: {
    "empty-lines": pluginEmptylines,
  },
  // reasonable defaults; pick/choose/modify all, one, or none
  rules: {
    "empty-lines/array":                [1, {"max": 0}],
    "empty-lines/array-assignment":     [1, {"max": 0}],
    "empty-lines/binary":               [1, {"max": 0}],
    "empty-lines/export":               [1, {"max": 0}],
    "empty-lines/function-parameters":  [1, {"max": 0}],
    "empty-lines/import":               [1, {"max": 0}],
    "empty-lines/object":               [1, {"max": 0}],
    "empty-lines/object-assignment":    [1, {"max": 0}],
    "empty-lines/return":               [1, {"max": 0}],
    "empty-lines/ternary":              [1, {"max": 0}],

    "empty-lines/for":                  [1, {"max": 1}],
    "empty-lines/if":                   [1, {"max": 1}],
    "empty-lines/switch":               [1, {"max": 1}],
    "empty-lines/try":                  [1, {"max": 1}],
    "empty-lines/while":                [1, {"max": 1}],

    "empty-lines/class-body":           [1, {"max": 2}],
    "empty-lines/function":             [1, {"max": 2}],
    "empty-lines/program":              [1, {"max": 3}],

    // jsx
    "empty-lines/jsx-empty-expression": [1, {"max": 0}],
    "empty-lines/jsx-opening-element":  [1, {"max": 0}],
    "empty-lines/jsx-opening-fragment": [2, {"max": -1, "inline":""}],
    "empty-lines/jsx-closing":          [2, {"max": -1, "inline":""}],

    // typescript
    "empty-lines/ts-interface":         [1, {"max": 0}],
    "empty-lines/ts-type":              [1, {"max": 0}]
  }
}];
```

### ▎ESLint: v8.x
```javascript
// .eslintrc.js
module.exports = {
  // ... other configurations
  plugins: ["empty-lines"],
  rules: {
    "empty-lines/array": [1, {"max": 0}]
  },
};
```
<br/>


## Rules

For more details and examples, go to [./docs/all.md](./docs/all.md) or click into a specific rule target below

<!-- AUTO_GEN:DETAILS -->
<details>

<summary><b>Scope/Hierarchy Reference Tree</b> <i>(click to reveal)</i> </summary>

> simplified for brevity–for the full spec visit: [typescript-eslint.io/.../ast-spec](https://typescript-eslint.io/packages/typescript-estree/ast-spec/)

```
⟳=recursive
■=tested-rule
└── ■ program ⟳
    ├── <Declarations>
    │   ├── ■ import-declaration
    │   │   ├── import-specifier
    │   │   ├── import-default-specifier
    │   │   ├── import-namespace-specifier
    │   │   └── import-attribute
    │   ├── export-all-declaration
    │   ├── export-default-declaration
    │   ├── ■ export
    │   │   └── export-specifier
    │   ├── variable-declaration
    │   │   └── variable-declarator
    │   │       ├── ■ array-pattern
    │   │       ├── ■ object-pattern
    │   │       └── assignment-pattern
    │   ├── ■ function-declaration ⟳
    │   │   └── block-statement ⟳
    │   └── class-declaration ⟳
    │       ├── decorator
    │       └── ■ class-body ⟳
    │           ├── method-definition ⟳
    │           │   └── block-statement ⟳
    │           ├── propertyDefinition
    │           ├── accessor-property
    │           └── static-block
    │
    ├── <Statements>
    │   ├── block-statement ⟳
    │   ├── expression-statement
    │   │   ├── assignment-expression ⟳
    │   │   ├── ■ binary-expression ⟳
    │   │   ├── ■ logical-expression ⟳
    │   │   ├── ■ conditional-expression ⟳
    │   │   ├── sequence-expression ⟳
    │   │   ├── ■ call-expression ⟳
    │   │   │   └── identifier
    │   │   ├── new-expression ⟳
    │   │   │   └── identifier
    │   │   ├── chain-expression
    │   │   ├── tagged-template-expression
    │   │   └── ■ arrow-function-expression ⟳
    │   │       └── block-statement ⟳
    │   ├── break-statement
    │   ├── continue-statement
    │   ├── debugger-statement
    │   ├── empty-statement
    │   ├── labeled-statement
    │   ├── ■ return-statement
    │   └── throw-statement
    │
    ├── <Control Flow>
    │   ├── ■ if-statement ⟳
    │   │   ├── block-statement ⟳
    │   │   └── ElseStatement
    │   │       └── block-statement ⟳
    │   ├── ■ switch-statement ⟳
    │   │   └── ■ switch-case ⟳
    │   │       └── block-statement ⟳
    │   ├── ■ try-statement ⟳
    │   │   ├── block-statement ⟳
    │   │   ├── catch-clause ⟳
    │   │   │   └── block-statement ⟳
    │   │   └── FinallyStatement
    │   │       └── block-statement ⟳
    │   ├── ■ while-statement ⟳
    │   │   └── block-statement ⟳
    │   ├── ■ do-while-statement ⟳
    │   │   └── block-statement ⟳
    │   ├── ■ for-statement ⟳
    │   │   └── block-statement ⟳
    │   ├── ■ for-in-statement ⟳
    │   │   └── block-statement ⟳
    │   ├── ■ for-of-statement ⟳
    │   │   └── block-statement ⟳
    │   └── with-statement ⟳
    │       └── block-statement ⟳
    │
    ├── <Expressions>
    │   ├── await-expression ⟳
    │   ├── yield-expression ⟳
    │   ├── unary-expression
    │   ├── update-expression
    │   ├── member-expression ⟳
    │   ├── meta-property
    │   ├── this-expression
    │   ├── super
    │   ├── private-identifier
    │   ├── ■ object-expression ⟳
    │   │   ├── property ⟳
    │   │   │   ├── literal
    │   │   │   ├── identifier
    │   │   │   └── ComputedPropertyName
    │   │   └── accessor-property
    │   ├── ■ array-expression ⟳
    │   │   └── spread-element ⟳
    │   └── template-literal ⟳
    │       └── template-element
    │
    ├── <JSX>
    │   ├── ■ jsx-element ⟳
    │   │   ├── ■ jsx-opening-element
    │   │   │   └── jsx-attribute ⟳
    │   │   ├── ■ jsx-closing-element
    │   │   ├── jsx-identifier
    │   │   └── jsx-member-expression
    │   ├── ■ jsx-fragment ⟳
    │   │   ├── ■ jsx-opening-fragment
    │   │   └── ■ jsx-closing-fragment
    │   ├── ■ jsx-expression-container
    │   │   └── ■ jsx-empty-expression
    │   ├── ■ jsx-spread-attribute ⟳
    │   ├── jsx-spread-child ⟳
    │   ├── jsx-namespaced-name
    │   └── jsx-text
    │
    ├── <Misc>
    │    ├── ■ import-expression
    │    ├── rest-element
    │    └── ■ function-expression ⟳
    │        └── block-statement ⟳
    │
    └── <TypeScript>
        ├── ts-abstract-accessor-property
        ├── ts-abstract-method-definition ⟳
        ├── ts-abstract-property-definition
        ├── ts-array-type ⟳
        ├── ts-as-expression
        ├── ts-class-implements ⟳
        ├── ts-conditional-type ⟳
        ├── ts-constructor-type ⟳
        ├── ts-construct-signature-declaration ⟳
        ├── ts-declare-function
        ├── ts-empty-body-function-expression
        ├── ts-enum-body ⟳
        │   ├── ts-enum-declaration
        │   └── ts-enum-member
        ├── ts-export-assignment
        ├── ts-external-module-reference
        ├── ts-function-type ⟳
        ├── ts-import-equals-declaration
        ├── ts-import-type
        ├── ts-indexed-access-type
        ├── ts-index-signature
        ├── ts-infer-type
        ├── ts-instantiation-expression
        ├── ts-interface-body ⟳
        ├── ts-interface-heritage
        ├── ts-intersection-type ⟳
        ├── ■ ts-interface-declaration ⟳
        ├── ts-literal-type ⟳
        ├── ts-mapped-type ⟳
        ├── ts-method-signature ⟳
        ├── ts-module-block ⟳
        │   └── ts-module-declaration
        ├── ts-named-tuple-member
        ├── ts-namespace-export-declaration
        ├── ts-non-null-expression
        ├── ts-optional-type
        ├── ts-parameter-property
        ├── ts-property-signature
        ├── ts-qualified-name
        ├── ts-rest-type
        ├── ts-satisfies-expression
        ├── ts-template-literal-type ⟳
        ├── ts-this-type
        ├── ts-tuple-type ⟳
        │   └── ts-named-tuple-member
        ├── ■ ts-type-alias-declaration
        ├── ts-type-annotation
        ├── ts-type-assertion
        ├── ■ ts-type-literal ⟳
        ├── ts-type-operator
        ├── ts-type-parameter
        │   ├── ts-type-parameterDeclaration
        │   └── ts-type-parameterInstantiation
        ├── ts-type-predicate
        ├── ts-type-query
        ├── ts-type-reference
        ├── ts-union-type ⟳
        │
        └── <Keyword>
            ├── ts-abstract-keyword
            ├── ts-any-keyword
            ├── ts-async-keyword
            ├── ts-big-int-keyword
            ├── ts-boolean-keyword
            ├── ts-declare-keyword
            ├── ts-export-keyword
            ├── ts-intrinsic-keyword
            ├── ts-never-keyword
            ├── ts-null-keyword
            ├── ts-number-keyword
            ├── ts-object-keyword
            ├── ts-private-keyword
            ├── ts-protected-keyword
            ├── ts-public-keyword
            ├── ts-readonly-keyword
            ├── ts-static-keyword
            ├── ts-string-keyword
            ├── ts-symbol-keyword
            ├── ts-undefined-keyword
            ├── ts-unknown-keyword
            └── ts-void-keyword
```


</details>
<!-- AUTO_GEN:DETAILS -->

<!-- AUTO_GEN:TESTED -->

### ▎ General
+ [`/array-expression`](./docs/array-expression.md) - the fancy name for an array `['vino']`
  + **alias**: [`/array`](./docs/array.md)
+ [`/array-pattern`](./docs/array-pattern.md) - otherwise known as an array assignment `const [a, b, c] = array;`
  + **alias**: [`/array-assignment`](./docs/array-assignment.md)
+ [`/arrow-function-expression`](./docs/arrow-function-expression.md)
+ [`/binary`](./docs/binary.md) - all the maths, mathy, <ins>and</ins> logic operators: `+ - * / > ^ < % & ? | = && || ??` _(implements TypeScript def)_
+ [`/binary-expression`](./docs/binary-expression.md) - all the maths & mathy operators: arithmetic, assignment, bitwise, comparison `+ - * / > ^ < % & ? | =`
+ [`/call-expression`](./docs/call-expression.md) - a function/method call like `console.log('im a call expression')`
+ [`/class-body`](./docs/class-body.md)
+ [`/conditional-expression`](./docs/conditional-expression.md) - conditional (ternary) operator
  + **alias**: [`/ternary`](./docs/ternary.md)
+ [`/export`](./docs/export.md) - targets `export {these, typesOf, exporters}`
+ [`/export-named-declaration`](./docs/export-named-declaration.md)
+ [`/for`](./docs/for.md)  _(targets children)_
  + [`/for-statement`](./docs/for-statement.md)
  + [`/for-in-statement`](./docs/for-in-statement.md)
  + [`/for-of-statement`](./docs/for-of-statement.md)
+ [`/function`](./docs/function.md) - targets the [`/block-statement`](./docs/rule-block-statement.ts) (body) of all functions
+ [`/function-declaration`](./docs/function-declaration.md)
+ [`/function-expression`](./docs/function-expression.md) - a non-hoisted function that is named or anonymous
+ [`/function-parameters`](./docs/function-parameters.md) - designed to work work in tandem with the [`/function`](./docs/rule-function.ts) rule
+ [`/if-statement`](./docs/if-statement.md)
  + **alias**: [`/if`](./docs/if.md)
+ [`/import`](./docs/import.md)  _(targets children)_
  + [`/import-declaration`](./docs/import-declaration.md)
  + [`/import-expression`](./docs/import-expression.md)
+ [`/logical-expression`](./docs/logical-expression.md)
+ [`/object-expression`](./docs/object-expression.md) - the fancy name for an object `{settee: 1}`
  + **alias**: [`/object`](./docs/object.md)
+ [`/object-pattern`](./docs/object-pattern.md) - otherwise known as an object assignment `const {a,z} = obj`
  + **alias**: [`/object-assignment`](./docs/object-assignment.md)
+ [`/program`](./docs/program.md) - targets whole file (two <i><ins>entire</ins></i> milliseconds faster than ESLint's `no-multiple-empty-lines` rule)
+ [`/return-statement`](./docs/return-statement.md)
  + **alias**: [`/return`](./docs/return.md)
+ [`/switch-case`](./docs/switch-case.md)
+ [`/switch-statement`](./docs/switch-statement.md)
  + **alias**: [`/switch`](./docs/switch.md)
+ [`/try-statement`](./docs/try-statement.md)
  + **alias**: [`/try`](./docs/try.md)
+ [`/while`](./docs/while.md)  _(targets children)_
  + [`/do-while-statement`](./docs/do-while-statement.md)
  + [`/while-statement`](./docs/while-statement.md)

### ▎ JSX
+ [`/jsx`](./docs/jsx.md)  _(targets children)_
  + [`/jsx-element`](./docs/jsx-element.md)
  + [`/jsx-fragment`](./docs/jsx-fragment.md)
+ [`/jsx-closing`](./docs/jsx-closing.md)  _(targets children)_
  + [`/jsx-closing-element`](./docs/jsx-closing-element.md)
  + [`/jsx-closing-fragment`](./docs/jsx-closing-fragment.md)
+ [`/jsx-empty-expression`](./docs/jsx-empty-expression.md)
+ [`/jsx-expression-container`](./docs/jsx-expression-container.md)
+ [`/jsx-opening`](./docs/jsx-opening.md)  _(targets children)_
  + [`/jsx-opening-element`](./docs/jsx-opening-element.md)
  + [`/jsx-opening-fragment`](./docs/jsx-opening-fragment.md)
+ [`/jsx-spread-attribute`](./docs/jsx-spread-attribute.md)

### ▎ TypeScript
+ [`/ts-interface-declaration`](./docs/ts-interface-declaration.md)
  + **alias**: [`/ts-interface`](./docs/ts-interface.md)
+ [`/ts-type-alias-declaration`](./docs/ts-type-alias-declaration.md) - anything that starts with `type`
  + **alias**: [`/ts-type`](./docs/ts-type.md)
+ [`/ts-type-literal`](./docs/ts-type-literal.md)
<!-- AUTO_GEN:TESTED -->
<br/>



## Untested Rules

For completeness, this plugin includes all ESLint rules, including non-applicable rules, like `debugger`


> [!NOTE]
> ⊳ Despite the "untested" label, all rules follow the same logic and should work as intended<br/>
> ⊳ To promote an un-tested rule to a tested rule, check out the largely automated steps [here](#-promoting-an-untested-rule-to-a-tested-rule)

<details>
<summary><b>All Untested Rules</b> <i>(click to reveal)</i> </summary>

<!-- AUTO_GEN:UNTESTED -->

### ▎ General
+ [`/_accessor-property`](./docs/accessor-property.md)
+ [`/_assignment-expression`](./docs/assignment-expression.md)
+ [`/_assignment-pattern`](./docs/assignment-pattern.md)
+ [`/_await-expression`](./docs/await-expression.md)
+ [`/_block-statement`](./docs/block-statement.md)
+ [`/_break-statement`](./docs/break-statement.md)
+ [`/_catch-clause`](./docs/catch-clause.md)
+ [`/_chain-expression`](./docs/chain-expression.md)
+ [`/_class-declaration`](./docs/class-declaration.md)
+ [`/_class-expression`](./docs/class-expression.md)
+ [`/_continue-statement`](./docs/continue-statement.md)
+ [`/_debugger-statement`](./docs/debugger-statement.md)
+ [`/_decorator`](./docs/decorator.md)
+ [`/_empty-statement`](./docs/empty-statement.md)
+ [`/_export-all-declaration`](./docs/export-all-declaration.md)
+ [`/_export-default-declaration`](./docs/export-default-declaration.md)
+ [`/_export-specifier`](./docs/export-specifier.md)
+ [`/_expression-statement`](./docs/expression-statement.md)
+ [`/_identifier`](./docs/identifier.md)
+ [`/_import-attribute`](./docs/import-attribute.md)
+ [`/_import-default-specifier`](./docs/import-default-specifier.md)
+ [`/_import-namespace-specifier`](./docs/import-namespace-specifier.md)
+ [`/_import-specifier`](./docs/import-specifier.md)
+ [`/_labeled-statement`](./docs/labeled-statement.md)
+ [`/_literal`](./docs/literal.md)
+ [`/_member-expression`](./docs/member-expression.md)
+ [`/_meta-property`](./docs/meta-property.md)
+ [`/_method-definition`](./docs/method-definition.md)
+ [`/_new-expression`](./docs/new-expression.md)
+ [`/_private-identifier`](./docs/private-identifier.md)
+ [`/_property`](./docs/property.md)
+ [`/_property-definition`](./docs/property-definition.md)
+ [`/_rest-element`](./docs/rest-element.md)
+ [`/_sequence-expression`](./docs/sequence-expression.md)
+ [`/_spread-element`](./docs/spread-element.md)
+ [`/_static-block`](./docs/static-block.md)
+ [`/_super`](./docs/super.md)
+ [`/_tagged-template-expression`](./docs/tagged-template-expression.md)
+ [`/_template-element`](./docs/template-element.md)
+ [`/_template-literal`](./docs/template-literal.md)
+ [`/_this-expression`](./docs/this-expression.md)
+ [`/_throw-statement`](./docs/throw-statement.md)
+ [`/_unary-expression`](./docs/unary-expression.md)
+ [`/_update-expression`](./docs/update-expression.md)
+ [`/_variable-declaration`](./docs/variable-declaration.md)
+ [`/_variable-declarator`](./docs/variable-declarator.md)
+ [`/_with-statement`](./docs/with-statement.md)
+ [`/_yield-expression`](./docs/yield-expression.md)

### ▎ JSX
+ [`/_jsx-attribute`](./docs/jsx-attribute.md)
+ [`/_jsx-identifier`](./docs/jsx-identifier.md)
+ [`/_jsx-member-expression`](./docs/jsx-member-expression.md)
+ [`/_jsx-namespaced-name`](./docs/jsx-namespaced-name.md)
+ [`/_jsx-spread-child`](./docs/jsx-spread-child.md)
+ [`/_jsx-text`](./docs/jsx-text.md)

### ▎ TypeScript
+ [`/_ts-abstract-accessor-property`](./docs/ts-abstract-accessor-property.md)
+ [`/_ts-abstract-keyword`](./docs/ts-abstract-keyword.md)
+ [`/_ts-abstract-method-definition`](./docs/ts-abstract-method-definition.md)
+ [`/_ts-abstract-property-definition`](./docs/ts-abstract-property-definition.md)
+ [`/_ts-any-keyword`](./docs/ts-any-keyword.md)
+ [`/_ts-array-type`](./docs/ts-array-type.md)
+ [`/_ts-as-expression`](./docs/ts-as-expression.md)
+ [`/_ts-async-keyword`](./docs/ts-async-keyword.md)
+ [`/_ts-big-int-keyword`](./docs/ts-big-int-keyword.md)
+ [`/_ts-boolean-keyword`](./docs/ts-boolean-keyword.md)
+ [`/_ts-call-signature-declaration`](./docs/ts-call-signature-declaration.md)
+ [`/_ts-class-implements`](./docs/ts-class-implements.md)
+ [`/_ts-conditional-type`](./docs/ts-conditional-type.md)
+ [`/_ts-construct-signature-declaration`](./docs/ts-construct-signature-declaration.md)
+ [`/_ts-constructor-type`](./docs/ts-constructor-type.md)
+ [`/_ts-declare-function`](./docs/ts-declare-function.md)
+ [`/_ts-declare-keyword`](./docs/ts-declare-keyword.md)
+ [`/_ts-empty-body-function-expression`](./docs/ts-empty-body-function-expression.md)
+ [`/_ts-enum-body`](./docs/ts-enum-body.md)
+ [`/_ts-enum-declaration`](./docs/ts-enum-declaration.md)
+ [`/_ts-enum-member`](./docs/ts-enum-member.md)
+ [`/_ts-export-assignment`](./docs/ts-export-assignment.md)
+ [`/_ts-export-keyword`](./docs/ts-export-keyword.md)
+ [`/_ts-external-module-reference`](./docs/ts-external-module-reference.md)
+ [`/_ts-function-type`](./docs/ts-function-type.md)
+ [`/_ts-import-equals-declaration`](./docs/ts-import-equals-declaration.md)
+ [`/_ts-import-type`](./docs/ts-import-type.md)
+ [`/_ts-index-signature`](./docs/ts-index-signature.md)
+ [`/_ts-indexed-access-type`](./docs/ts-indexed-access-type.md)
+ [`/_ts-infer-type`](./docs/ts-infer-type.md)
+ [`/_ts-instantiation-expression`](./docs/ts-instantiation-expression.md)
+ [`/_ts-interface-body`](./docs/ts-interface-body.md)
+ [`/_ts-interface-heritage`](./docs/ts-interface-heritage.md)
+ [`/_ts-intersection-type`](./docs/ts-intersection-type.md)
+ [`/_ts-intrinsic-keyword`](./docs/ts-intrinsic-keyword.md)
+ [`/_ts-literal-type`](./docs/ts-literal-type.md)
+ [`/_ts-mapped-type`](./docs/ts-mapped-type.md)
+ [`/_ts-method-signature`](./docs/ts-method-signature.md)
+ [`/_ts-module-block`](./docs/ts-module-block.md)
+ [`/_ts-module-declaration`](./docs/ts-module-declaration.md)
+ [`/_ts-named-tuple-member`](./docs/ts-named-tuple-member.md)
+ [`/_ts-namespace-export-declaration`](./docs/ts-namespace-export-declaration.md)
+ [`/_ts-never-keyword`](./docs/ts-never-keyword.md)
+ [`/_ts-non-null-expression`](./docs/ts-non-null-expression.md)
+ [`/_ts-null-keyword`](./docs/ts-null-keyword.md)
+ [`/_ts-number-keyword`](./docs/ts-number-keyword.md)
+ [`/_ts-object-keyword`](./docs/ts-object-keyword.md)
+ [`/_ts-optional-type`](./docs/ts-optional-type.md)
+ [`/_ts-parameter-property`](./docs/ts-parameter-property.md)
+ [`/_ts-private-keyword`](./docs/ts-private-keyword.md)
+ [`/_ts-property-signature`](./docs/ts-property-signature.md)
+ [`/_ts-protected-keyword`](./docs/ts-protected-keyword.md)
+ [`/_ts-public-keyword`](./docs/ts-public-keyword.md)
+ [`/_ts-qualified-name`](./docs/ts-qualified-name.md)
+ [`/_ts-readonly-keyword`](./docs/ts-readonly-keyword.md)
+ [`/_ts-rest-type`](./docs/ts-rest-type.md)
+ [`/_ts-satisfies-expression`](./docs/ts-satisfies-expression.md)
+ [`/_ts-static-keyword`](./docs/ts-static-keyword.md)
+ [`/_ts-string-keyword`](./docs/ts-string-keyword.md)
+ [`/_ts-symbol-keyword`](./docs/ts-symbol-keyword.md)
+ [`/_ts-template-literal-type`](./docs/ts-template-literal-type.md)
+ [`/_ts-this-type`](./docs/ts-this-type.md)
+ [`/_ts-tuple-type`](./docs/ts-tuple-type.md)
+ [`/_ts-type-annotation`](./docs/ts-type-annotation.md)
+ [`/_ts-type-assertion`](./docs/ts-type-assertion.md)
+ [`/_ts-type-operator`](./docs/ts-type-operator.md)
+ [`/_ts-type-parameter`](./docs/ts-type-parameter.md)
+ [`/_ts-type-parameter-declaration`](./docs/ts-type-parameter-declaration.md)
+ [`/_ts-type-parameter-instantiation`](./docs/ts-type-parameter-instantiation.md)
+ [`/_ts-type-predicate`](./docs/ts-type-predicate.md)
+ [`/_ts-type-query`](./docs/ts-type-query.md)
+ [`/_ts-type-reference`](./docs/ts-type-reference.md)
+ [`/_ts-undefined-keyword`](./docs/ts-undefined-keyword.md)
+ [`/_ts-union-type`](./docs/ts-union-type.md)
+ [`/_ts-unknown-keyword`](./docs/ts-unknown-keyword.md)
+ [`/_ts-void-keyword`](./docs/ts-void-keyword.md)
<!-- AUTO_GEN:UNTESTED -->

</details>

<br/>


## Options

### ▎ `max`

The `max` option specifies the maximum number of consecutive _(empty)_ lines allowed within the scope
> default: `3`

```js
/* eslint empty-lines/function: ["warn", {"max":0}] */
const aFactorium = (num = 1, fac = 2) => {

  return num ^ fac;
};

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const aFactorium = (num = 1, fac = 2) => {
  return num ^ fac;
};
```
<br/>

> [!IMPORTANT]
> **Rule execution is independent**; ergo, if two rules have the same scope, both rules will report errors (example below)


```ts
/*eslint empty-lines/program:  [1, {"max": 0}]*/
/*eslint empty-lines/function: [1, {"max": 0}]*/
const warningsOnErrors = (problematic: string) => {

  return (): string => {

    return problematic;
  };
};
/* > ESLint Output
   4:1  error  .../program : contains 1 empty lines, the maximum is 0
   4:1  error  .../function: contains 1 empty lines, the maximum is 0
   6:1  error  .../program : contains 1 empty lines, the maximum is 0
   6:1  error  .../function: contains 1 empty lines, the maximum is 0
*/
```
<br/>
<br/>


### ▎ `whiteSpaceIsEmpty`

The `whiteSpaceIsEmpty` option controls how 'empty' lines are defined. By default, a line is only considered empty if it contains no characters <b><ins>and</ins></b> no whitespace. However, if enabled (`whiteSpaceIsEmpty: true`), lines that contain only whitespace _(spaces and/or tabulators)_ are also considered empty.
> default: `false`

```js
/* eslint empty-lines/function: [1, {"max":0,"whiteSpaceIsEmpty":true}] */

const thisFunctionIsFullOfWhiteSpace = (trust = 0, me = 1) => {
                                                                                
                                                                                
  return trust + me;
};

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const thisFunctionIsFullOfWhiteSpace = (trust = 0, me = 1) => {
  return trust + me;
};
```
<br/>
<br/>

### ▎ `inline`

The `inline` option is a conditional option that is only enabled if all are true:

1. The `inline` option key is defined with a value of: `true` or string (`" "`)
2. The `max` value is set to zero (`0`)
3. One or more empty lines are present

While technically correct, this this behavior is probably not what you want/expect; check [force/hard inline](#-forcehard-inline)

<br/>


**With `inline: ""`**
```jsx
/* eslint empty-lines/jsx-closing: ["warn", {"max":0, inline:""}] */
const NoSpaceForLife = () => <>
    <h1>No Space In Fragments Please</h1>
  </

    >;

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧   WITH INLINE   ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const NoSpaceForLife = () => <>
    <h1>No Space In Fragments Please</h1>
  </>;
```
<br/>



**Without `inline`**
```jsx
/* eslint empty-lines/jsx-closing: ["warn", {"max":0}] */
const NoSpaceForLife = () => <>
    <h1>No Space In Fragments Please</h1>
  </

    >;

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧  WITHOUT INLINE  ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const NoSpaceForLife = () => <>
    <h1>No Space In Fragments Please</h1>
  </
    >;

```
<br/>

**What Not to Do**
```jsx
/* eslint empty-lines/function: ["warn", {"max":0,inline:"\n  // yo, tom, clean up your damn code\n  "}] */
const sillyPad = (val = '', pad = 1) => {
  const res = String(val).padEnd(pad, ' ');

  return res;
}

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧  WHAT NOT TO DO  ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const sillyPad = (val = '', pad = 1) => {
  const res = String(val).padEnd(pad, ' ');
  // yo, tom, clean up your damn code
  return res;
}

```
<br/>
<br/>


### ▎ Force/Hard `inline`

Safety comes first, so this plugin only removes empty lines, but you can disable this safety feature by setting `max` set to `-1` alongside an `inline` value to redefine 'empty' as a more nuanced value of negative none
> default: `none`

To understand the use case, check the following example, which does not raise any ESLint errors:
```jsx
/* eslint empty-lines/jsx-closing: ["warn", {"max":0,"inline":""}] */
const HowManyIsTooMany = () => {
  return (<div>
    <h1>Negative None</h1
    >
  </div
  >);
};
```
No empty lines == no errors, but what you probably want/perfer is the following:
```jsx
/* eslint empty-lines/jsx-closing: ["warn", {"max":-1,"inline":""}] */
const HowManyIsTooMany = () => {
  return (<div>
    <h1>Negative None</h1
    >
  </div
  >);
};

/* ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ 🟢 FIXED 🟢 ↧ ↧ ↧ */

const HowManyIsTooMany = () => {
  return (<div>
    <h1>Negative None</h1>
  </div>);
};
```

> [!CAUTION]
> **DO NOT** use within any **whitespace** **sensitive** context/scope; it's only desinged for simple use-cases like `jsx-closing`

```jsx
/* eslint empty-lines/program: ["warn", {"max":-1,"inline":""}] */
const ForceDeletesWhiteSpace = () => <>
  <h1>
  Oh No! All The WhiteSpace Is Gone!
  </h1>
</>;

/* ↧ ↧ ↧ 🔴 FIXED, BUT BAD 🔴 ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ ↧ 🔴 FIXED, BUT BAD 🔴 ↧ ↧ ↧ */

const ForceDeletesWhiteSpace = () => <><h1>OhNo!AllTheWhiteSpaceIsGone!</h1></>;
```
<br/>
<br/>



## Development/Contributing

To get started, ensure you have satisfied the [Bun](https://bun.sh) and [Make](https://www.gnu.org/software/make/manual/make.html) build dependencies.

> [!NOTE]
> This plugin takes care of most documentation and configuration tasks automatically, so it's best to follow the format and conventions of the existing rules. However, if the `make build` step throws you any unexpected curve balls or problems, feel free to submit your pull request anyway and let me know.

### ▎ Pull Request Steps

1. Commit your changes and code 
2. Run `make build` to lint, build, update, and regenerate all rules, tests, and their documentation
3. Assuming everything checks out
  1. Commit any auto-generated documentation changes
  2. Push your branch to the repository
  3. Submit a pull request


### ▎ Promoting an Untested Rule to a Tested Rule

1. Run `make promote_untested` _(or manually handle the scaffolding and setup)_
2. Enter the name of an untested rule, such as `rule-catch-clause`
3. Write tests for the now-promoted rule in `./src/tested/<id>.test.ts` _(ideally, 4+ test cases for `valid` and `invalid`)_
4. Commit changes, run `make build` to regenerate `index.ts` paths, `Makefile` tests, and docs
5. Submit a pull request


> [!TIP]
> In terms of enjoyment, writing and debugging ESLint tests ranks somewhere between a root canal and a tax audit, but you can make the process *marginally* less painful by using the test debug flag (`DEBUG=1 make test`) and, if necessary, `bunx patch-package` to pretty diff print failed tests.


<br />

### ▎Makefile Reference

```
# USAGE
  make [flags...] <target>

# TARGET
  -------------------
   release               clean, setup, build, lint, test, aok (everything but the kitchen sink)
  -------------------
   build                 builds the .{js,d.ts} (skips: lint, test, and .min.* build)
   build_cjs             builds the .cjs export
   build_esm             builds the .js (esm) export
   build_declarations    builds typescript .d.{ts,mts,cts} declarations
  -------------------
   install               installs dependencies via bun
   update                updates dependencies
   update_dry            lists dependencies that would be updated via 'make update'
  -------------------
   lint                  lints via tsc & eslint
   lint_eslint           lints via eslint
   lint_eslint_fix       lints and auto-fixes via eslint --fix
   lint_tsc              lints via tsc
  -------------------
   promote_untested      promote an untested target rule (moves/updates file/test files into src)
   regen                 update/regenerate index/makefile and makes all docs for all rules
   regen_dry             update/regenerate index/makefile and makes all docs for all rules
  -------------------
   test                  runs all tests for all rules
  -------------------
   help                  displays (this) help screen

# FLAGS
  -------------------
   BUN                   [? ] bun build flag(s) (e.g: make BUN="--banner='// bake until golden brown'")
  -------------------
   CJS                   [?1] builds the cjs (CommonJS) target on 'make release'
   EXE                   [?js|mjs] default esm build extension
   TAR                   [?0] build target env (-1=bun, 0=node, 1=dom, 2=dom+iife, 3=dom+iife+userscript)
   MIN                   [?1] builds minified (*.min.{mjs,cjs,js}) targets on 'make release'
  -------------------
   BAIL                  [?1] fail fast (bail) on the first test or lint error
   ENV                   [?DEV|PROD|TEST] sets the 'ENV' & 'IS_*' static build variables (else auto-set)
   TEST                  [?0] sets the 'IS_TEST' static build variable (always 1 if test target)
   WATCH                 [?0] sets the '--watch' flag for bun/tsc (e.g: WATCH=1 make test)
  -------------------
   DEBUG                 [?0] enables verbose logging and sets the 'IS_DEBUG' static build variable
   QUIET                 [?0] disables pretty-printed/log target (INIT/DONE) info
   NO_COLOR              [?0] disables color logging/ANSI codes
   TIMING                [0|1] eslint perf timing flag
```

<br />



## License

```
MIT License

Copyright (c) 2025 te <legal@fetchTe.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
