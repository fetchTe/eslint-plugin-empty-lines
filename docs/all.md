# One Doc to Rule the All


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

| Table                                                                      | of                                                                         | Contents                                                                   |                                                                            |
| :--------------------------------------------------------------------------| :--------------------------------------------------------------------------| :--------------------------------------------------------------------------| :--------------------------------------------------------------------------|
| _*_ =tested                                                                | [`import-namespace-specifier`](#import-namespace-specifier)                | [`ternary`](#ternary) _*_                                                      | [`ts-namespace-export-declaration`](#ts-namespace-export-declaration)      |
| [`accessor-property`](#accessor-property)                                  | [`import-specifier`](#import-specifier)                                    | [`this-expression`](#this-expression)                                      | [`ts-never-keyword`](#ts-never-keyword)                                    |
| [`array`](#array) _*_                                                          | [`jsx`](#jsx) _*_                                                              | [`throw-statement`](#throw-statement)                                      | [`ts-non-null-expression`](#ts-non-null-expression)                        |
| [`array-assignment`](#array-assignment) _*_                                    | [`jsx-attribute`](#jsx-attribute)                                          | [`try`](#try) _*_                                                              | [`ts-null-keyword`](#ts-null-keyword)                                      |
| [`array-expression`](#array-expression) _*_                                    | [`jsx-closing`](#jsx-closing) _*_                                              | [`try-statement`](#try-statement) _*_                                          | [`ts-number-keyword`](#ts-number-keyword)                                  |
| [`array-pattern`](#array-pattern) _*_                                          | [`jsx-closing-element`](#jsx-closing-element) _*_                              | [`ts-abstract-accessor-property`](#ts-abstract-accessor-property)          | [`ts-object-keyword`](#ts-object-keyword)                                  |
| [`arrow-function-expression`](#arrow-function-expression) _*_                  | [`jsx-closing-fragment`](#jsx-closing-fragment) _*_                            | [`ts-abstract-keyword`](#ts-abstract-keyword)                              | [`ts-optional-type`](#ts-optional-type)                                    |
| [`assignment-expression`](#assignment-expression)                          | [`jsx-element`](#jsx-element) _*_                                              | [`ts-abstract-method-definition`](#ts-abstract-method-definition)          | [`ts-parameter-property`](#ts-parameter-property)                          |
| [`assignment-pattern`](#assignment-pattern)                                | [`jsx-empty-expression`](#jsx-empty-expression) _*_                            | [`ts-abstract-property-definition`](#ts-abstract-property-definition)      | [`ts-private-keyword`](#ts-private-keyword)                                |
| [`await-expression`](#await-expression)                                    | [`jsx-expression-container`](#jsx-expression-container) _*_                    | [`ts-any-keyword`](#ts-any-keyword)                                        | [`ts-property-signature`](#ts-property-signature)                          |
| [`binary`](#binary) _*_                                                        | [`jsx-fragment`](#jsx-fragment) _*_                                            | [`ts-array-type`](#ts-array-type)                                          | [`ts-protected-keyword`](#ts-protected-keyword)                            |
| [`binary-expression`](#binary-expression) _*_                                  | [`jsx-identifier`](#jsx-identifier)                                        | [`ts-as-expression`](#ts-as-expression)                                    | [`ts-public-keyword`](#ts-public-keyword)                                  |
| [`block-statement`](#block-statement)                                      | [`jsx-member-expression`](#jsx-member-expression)                          | [`ts-async-keyword`](#ts-async-keyword)                                    | [`ts-qualified-name`](#ts-qualified-name)                                  |
| [`break-statement`](#break-statement)                                      | [`jsx-namespaced-name`](#jsx-namespaced-name)                              | [`ts-big-int-keyword`](#ts-big-int-keyword)                                | [`ts-readonly-keyword`](#ts-readonly-keyword)                              |
| [`call-expression`](#call-expression) _*_                                      | [`jsx-opening`](#jsx-opening) _*_                                              | [`ts-boolean-keyword`](#ts-boolean-keyword)                                | [`ts-rest-type`](#ts-rest-type)                                            |
| [`catch-clause`](#catch-clause)                                            | [`jsx-opening-element`](#jsx-opening-element) _*_                              | [`ts-call-signature-declaration`](#ts-call-signature-declaration)          | [`ts-satisfies-expression`](#ts-satisfies-expression)                      |
| [`chain-expression`](#chain-expression)                                    | [`jsx-opening-fragment`](#jsx-opening-fragment) _*_                            | [`ts-class-implements`](#ts-class-implements)                              | [`ts-static-keyword`](#ts-static-keyword)                                  |
| [`class-body`](#class-body) _*_                                                | [`jsx-spread-attribute`](#jsx-spread-attribute) _*_                            | [`ts-conditional-type`](#ts-conditional-type)                              | [`ts-string-keyword`](#ts-string-keyword)                                  |
| [`class-declaration`](#class-declaration)                                  | [`jsx-spread-child`](#jsx-spread-child)                                    | [`ts-construct-signature-declaration`](#ts-construct-signature-declaration)| [`ts-symbol-keyword`](#ts-symbol-keyword)                                  |
| [`class-expression`](#class-expression)                                    | [`jsx-text`](#jsx-text)                                                    | [`ts-constructor-type`](#ts-constructor-type)                              | [`ts-template-literal-type`](#ts-template-literal-type)                    |
| [`conditional-expression`](#conditional-expression) _*_                        | [`labeled-statement`](#labeled-statement)                                  | [`ts-declare-function`](#ts-declare-function)                              | [`ts-this-type`](#ts-this-type)                                            |
| [`continue-statement`](#continue-statement)                                | [`literal`](#literal)                                                      | [`ts-declare-keyword`](#ts-declare-keyword)                                | [`ts-tuple-type`](#ts-tuple-type)                                          |
| [`debugger-statement`](#debugger-statement)                                | [`logical-expression`](#logical-expression) _*_                                | [`ts-empty-body-function-expression`](#ts-empty-body-function-expression)  | [`ts-type`](#ts-type) _*_                                                      |
| [`decorator`](#decorator)                                                  | [`member-expression`](#member-expression)                                  | [`ts-enum-body`](#ts-enum-body)                                            | [`ts-type-alias-declaration`](#ts-type-alias-declaration) _*_                  |
| [`do-while-statement`](#do-while-statement) _*_                                | [`meta-property`](#meta-property)                                          | [`ts-enum-declaration`](#ts-enum-declaration)                              | [`ts-type-annotation`](#ts-type-annotation)                                |
| [`empty-statement`](#empty-statement)                                      | [`method-definition`](#method-definition)                                  | [`ts-enum-member`](#ts-enum-member)                                        | [`ts-type-assertion`](#ts-type-assertion)                                  |
| [`export`](#export) _*_                                                        | [`new-expression`](#new-expression)                                        | [`ts-export-assignment`](#ts-export-assignment)                            | [`ts-type-literal`](#ts-type-literal) _*_                                      |
| [`export-all-declaration`](#export-all-declaration)                        | [`object`](#object) _*_                                                        | [`ts-export-keyword`](#ts-export-keyword)                                  | [`ts-type-operator`](#ts-type-operator)                                    |
| [`export-default-declaration`](#export-default-declaration)                | [`object-assignment`](#object-assignment) _*_                                  | [`ts-external-module-reference`](#ts-external-module-reference)            | [`ts-type-parameter`](#ts-type-parameter)                                  |
| [`export-named-declaration`](#export-named-declaration) _*_                    | [`object-expression`](#object-expression) _*_                                  | [`ts-function-type`](#ts-function-type)                                    | [`ts-type-parameter-declaration`](#ts-type-parameter-declaration)          |
| [`export-specifier`](#export-specifier)                                    | [`object-pattern`](#object-pattern) _*_                                        | [`ts-import-equals-declaration`](#ts-import-equals-declaration)            | [`ts-type-parameter-instantiation`](#ts-type-parameter-instantiation)      |
| [`expression-statement`](#expression-statement)                            | [`private-identifier`](#private-identifier)                                | [`ts-import-type`](#ts-import-type)                                        | [`ts-type-predicate`](#ts-type-predicate)                                  |
| [`for`](#for) _*_                                                              | [`program`](#program) _*_                                                      | [`ts-index-signature`](#ts-index-signature)                                | [`ts-type-query`](#ts-type-query)                                          |
| [`for-in-statement`](#for-in-statement) _*_                                    | [`property`](#property)                                                    | [`ts-indexed-access-type`](#ts-indexed-access-type)                        | [`ts-type-reference`](#ts-type-reference)                                  |
| [`for-of-statement`](#for-of-statement) _*_                                    | [`property-definition`](#property-definition)                              | [`ts-infer-type`](#ts-infer-type)                                          | [`ts-undefined-keyword`](#ts-undefined-keyword)                            |
| [`for-statement`](#for-statement) _*_                                          | [`rest-element`](#rest-element)                                            | [`ts-instantiation-expression`](#ts-instantiation-expression)              | [`ts-union-type`](#ts-union-type)                                          |
| [`function`](#function) _*_                                                    | [`return`](#return) _*_                                                        | [`ts-interface`](#ts-interface) _*_                                            | [`ts-unknown-keyword`](#ts-unknown-keyword)                                |
| [`function-declaration`](#function-declaration) _*_                            | [`return-statement`](#return-statement) _*_                                    | [`ts-interface-body`](#ts-interface-body)                                  | [`ts-void-keyword`](#ts-void-keyword)                                      |
| [`function-expression`](#function-expression) _*_                              | [`sequence-expression`](#sequence-expression)                              | [`ts-interface-declaration`](#ts-interface-declaration) _*_                    | [`unary-expression`](#unary-expression)                                    |
| [`function-parameters`](#function-parameters) _*_                              | [`spread-element`](#spread-element)                                        | [`ts-interface-heritage`](#ts-interface-heritage)                          | [`update-expression`](#update-expression)                                  |
| [`identifier`](#identifier)                                                | [`static-block`](#static-block)                                            | [`ts-intersection-type`](#ts-intersection-type)                            | [`variable-declaration`](#variable-declaration)                            |
| [`if`](#if) _*_                                                                | [`super`](#super)                                                          | [`ts-intrinsic-keyword`](#ts-intrinsic-keyword)                            | [`variable-declarator`](#variable-declarator)                              |
| [`if-statement`](#if-statement) _*_                                            | [`switch`](#switch) _*_                                                        | [`ts-literal-type`](#ts-literal-type)                                      | [`while`](#while) _*_                                                          |
| [`import`](#import) _*_                                                        | [`switch-case`](#switch-case) _*_                                              | [`ts-mapped-type`](#ts-mapped-type)                                        | [`while-statement`](#while-statement) _*_                                      |
| [`import-attribute`](#import-attribute)                                    | [`switch-statement`](#switch-statement) _*_                                    | [`ts-method-signature`](#ts-method-signature)                              | [`with-statement`](#with-statement)                                        |
| [`import-declaration`](#import-declaration) _*_                                | [`tagged-template-expression`](#tagged-template-expression)                | [`ts-module-block`](#ts-module-block)                                      | [`yield-expression`](#yield-expression)                                    |
| [`import-default-specifier`](#import-default-specifier)                    | [`template-element`](#template-element)                                    | [`ts-module-declaration`](#ts-module-declaration)                          |                                                                            |
| [`import-expression`](#import-expression) _*_                                  | [`template-literal`](#template-literal)                                    | [`ts-named-tuple-member`](#ts-named-tuple-member)                          |                                                                            |

---
<!-- AUTO GENERATED via src/untested/rule-accessor-property.ts -->
## `accessor-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AccessorProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AccessorProperty
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** AccessorProperty type
**Signature:**

```typescript
export type AccessorProperty = AccessorPropertyComputedName | AccessorPropertyNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-array.ts -->
## `array`

> alias: [`/array-expression`](./docs/array-expression.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',
  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,

  2, [
    1,
    2,

    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun', 'moon', 'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,


  2, [
    1,
    2,


    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayExpression interface
**Signature:**

```typescript
export interface ArrayExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |                                                                          |
| -------- | --------- | ------------------------------ | ----------- | ------------------------------------------------------------------------ |
| elements |           | Expression \| SpreadElement    | `null`        | an element will be `null` in the case of a sparse array: `[1, ,3]` |
| type     |           | AST_NODE_TYPES.ArrayExpression |             |                                                                          |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-array-assignment.ts -->
## `array-assignment`

> alias: [`/array-pattern`](./docs/array-pattern.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,
    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,

  b,

  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([ solar, lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,


  b,



  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayPattern interface
**Signature:**

```typescript
export interface ArrayPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| decorators     |           | Decorator                      |             |
| elements       |           | (DestructuringPattern \| `null`) |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.ArrayPattern    |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-array-expression.ts -->
## `array-expression`

> alias: [`/array`](./docs/array.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',
  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,

  2, [
    1,
    2,

    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun', 'moon', 'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-expression: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-expression: ["warn", [{"max":1}]] */
const nestedArray = [
  1,


  2, [
    1,
    2,


    3,
  ],
  3,
];

/* eslint empty-newlines/array-expression: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayExpression interface
**Signature:**

```typescript
export interface ArrayExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |                                                                          |
| -------- | --------- | ------------------------------ | ----------- | ------------------------------------------------------------------------ |
| elements |           | Expression \| SpreadElement    | `null`        | an element will be `null` in the case of a sparse array: `[1, ,3]` |
| type     |           | AST_NODE_TYPES.ArrayExpression |             |                                                                          |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-array-pattern.ts -->
## `array-pattern`

> alias: [`/array-assignment`](./docs/array-assignment.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrayPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrayPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,
    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,

  b,

  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([ solar, lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/array-pattern: ["warn", [{"max":0}]] */
const topTierArray = (trinity = [
  'primal',

  'fission',
  'nuclear',
]) => {
  const [
    rapture,

    ragnarok,
    armageddon,
  ] = trinity;
  return {rapture, ragnarok, armageddon};
};

/* eslint empty-newlines/array-pattern: ["warn", [{"max":1}]] */
const [
  a,


  b,



  c,
] = [1, 2, 3];

/* eslint empty-newlines/array-pattern: ["warn", [{"max":0,"inline":" "}]] */
const celestialBody = {
  orbit: ['sun',

    'moon',

    'stars'],
  describe: ([

             solar,

             lunar, stellar]) =>
    ['Orbiting around', solar, lunar, 'and', stellar].join(' ')
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrayPattern interface
**Signature:**

```typescript
export interface ArrayPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| decorators     |           | Decorator                      |             |
| elements       |           | (DestructuringPattern \| `null`) |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.ArrayPattern    |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-arrow-function-expression.ts -->
## `arrow-function-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ArrowFunctionExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ArrowFunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0}]] */
// ArrowFunctionExpression targets the entire expression
  // unlike the /function rule which only targets the BlockStatement
  const arrow = () => ([
    1,
    2,
    3
  ]);

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":1}]] */
const arrow = () => {
  const pharaoh = 1;

  return pharaoh;
}

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const marrow = () => {
  const arrow = 1;
  return arrow;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0}]] */
// ArrowFunctionExpression targets the entire expression
  // unlike the /function rule which only targets the BlockStatement
  const arrow = () => ([
    1,


    2,

    3
  ]);

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":1}]] */
const arrow = () => {
  const pharaoh = 1;


  return pharaoh;
}

/* eslint empty-newlines/arrow-function-expression: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const marrow = () => {
  const arrow = 1;
  
  return arrow;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ArrowFunctionExpression interface
**Signature:**

```typescript
export interface ArrowFunctionExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description |
| -------------- | --------- | --------------------------------------- | ----------- |
| async          |           | boolean                                 |             |
| body           |           | BlockStatement \| Expression            |             |
| expression     |           | boolean                                 |             |
| generator      |           | boolean                                 |             |
| id             |           | `null`                                    |             |
| params         |           | Parameter                               |             |
| returnType     |           | TSTypeAnnotation \| `undefined`           |             |
| type           |           | AST_NODE_TYPES.ArrowFunctionExpression  |             |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-assignment-expression.ts -->
## `assignment-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AssignmentExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AssignmentExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** AssignmentExpression interface
**Signature:**

```typescript
export interface AssignmentExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                | Description |
| -------- | --------- | ----------------------------------- | ----------- |
| left     |           | Expression                          |             |
| operator |           | ValueOf<AssignmentOperatorToText>   |             |
| right    |           | Expression                          |             |
| type     |           | AST_NODE_TYPES.AssignmentExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-assignment-pattern.ts -->
## `assignment-pattern`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AssignmentPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AssignmentPattern
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** AssignmentPattern interface
**Signature:**

```typescript
export interface AssignmentPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                             | Description |
| -------------- | --------- | -------------------------------- | ----------- |
| decorators     |           | Decorator                        |             |
| left           |           | BindingName                      |             |
| optional       |           | boolean                          |             |
| right          |           | Expression                       |             |
| type           |           | AST_NODE_TYPES.AssignmentPattern |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`    |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-await-expression.ts -->
## `await-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `AwaitExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
AwaitExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** AwaitExpression interface
**Signature:**

```typescript
export interface AwaitExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression                     |             |
| type     |           | AST_NODE_TYPES.AwaitExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-binary.ts -->
## `binary`

#### Description
This rule limits the number of consecutive empty lines allowed within `BinaryExpression` and `LogicalExpression`.This rule implements the TypeScript definition, which includes LogicalExpressions in addition to the standard cast of criminals. In other words, any kind of maths, mathy, nullish, OR, AND operation: arithmetic, assignment, bitwise, comparison, logical, `in`, and `instanceof` (colloquially known as smooth operators; loved in seven languages). 
```js
// Assignment operators
x += 1;    // addition assignment
x -= 1;    // subtraction assignment
x *= 1;    // multiplication assignment
x /= 1;    // division assignment
x %= 1;    // remainder assignment
x &= 1;    // bitwise AND assignment
x ^= 1;    // bitwise XOR assignment
x |= 1;    // bitwise OR assignment
x **= -1;  // exponentiation assignment
x <<= -1;  // left shift assignment
x >>= -1;  // signed right shift assignment
x >>>= 1;  // unsigned right shift assignment

// Arithmetic operators
x + 2;    // addition
x - 2;    // subtraction
x * 2;    // multiplication
x / 2;    // division
x % 2;    // modulus
x ** 2;   // exponentiation

// Comparison operators
x == '3'; // equality
x === 3;  // strict equality
x != '3'; // inequality
x !== 3;  // strict inequality
x > 3;    // greater than
x < 3;    // less than
x >= 3;   // greater than or equal
x <= 3;   // less than or equal

// Bitwise operators
x & 4;    // bitwise AND
x | 4;    // bitwise OR
x ^ 4;    // bitwise XOR
x << 4;   // left shift
x >> 4;   // signed right shift
x >>> 4;  // unsigned right shift

// In operator (has property)
x in { prop: 'value' };

// instanceof operator (is instanceof array)
x instanceof Array;

// Logical operators
x && 5;   // logical AND
x || 5;   // logical OR
x ?? 5;   // nullish coalescing
```


> alts: [`/binary-expression`](./docs/binary-expression.md), [`/logical-expression`](./docs/logical-expression.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
BinaryExpression
LogicalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/binary: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)
      >>> shift 
      || butMaybe;

/* eslint empty-newlines/binary: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable

        > 3 ? 1

        + isVariable : isVariable;

/* eslint empty-newlines/binary: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2) ^ ((t - 1) >> 2) ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(((n|0x1F)<<2)^((n&0xFF)>>1)^((n^0xF)|0x1F)^(n>>>2))+1;
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/binary: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)

      >>> shift 

      || butMaybe;

/* eslint empty-newlines/binary: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable


        > 3 ? 1


        + isVariable : isVariable;

/* eslint empty-newlines/binary: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2)

      ^ ((t - 1) >> 2)

      ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(
      ((n | 0x1F)

       << 2)

      ^ ((n & 0xFF) >> 1)
      ^ ((n ^ 0xF)
         | 0x1F)
      ^ (n

         >>> 2)
  ) + 1;
};
```




### BinaryExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** BinaryExpression interface
**Signature:**

```typescript
export interface BinaryExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| left     |           | Expression \| PrivateIdentifier |             |
| operator |           | ValueOf<BinaryOperatorToText>   |             |
| right    |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.BinaryExpression |             |



###  LogicalExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** LogicalExpression interface
**Signature:**

```typescript
export interface LogicalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| left     |           | Expression                       |             |
| operator |           | `&&` \| `??` \| `\|\|`           |             |
| right    |           | Expression                       |             |
| type     |           | AST_NODE_TYPES.LogicalExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-binary-expression.ts -->
## `binary-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `BinaryExpression`.In other words, any kind of maths and/or mathy operation: arithmetic, assignment, bitwise, comparison, `in`, and `instanceof` (colloquially known as smooth operators; loved in seven languages). 
```js
// Assignment operators
x += 1;    // addition assignment
x -= 1;    // subtraction assignment
x *= 1;    // multiplication assignment
x /= 1;    // division assignment
x %= 1;    // remainder assignment
x &= 1;    // bitwise AND assignment
x ^= 1;    // bitwise XOR assignment
x |= 1;    // bitwise OR assignment
x **= -1;  // exponentiation assignment
x <<= -1;  // left shift assignment
x >>= -1;  // signed right shift assignment
x >>>= 1;  // unsigned right shift assignment

// Arithmetic operators
x + 2;    // addition
x - 2;    // subtraction
x * 2;    // multiplication
x / 2;    // division
x % 2;    // modulus
x ** 2;   // exponentiation

// Comparison operators
x == '3'; // equality
x === 3;  // strict equality
x != '3'; // inequality
x !== 3;  // strict inequality
x > 3;    // greater than
x < 3;    // less than
x >= 3;   // greater than or equal
x <= 3;   // less than or equal

// Bitwise operators
x & 4;    // bitwise AND
x | 4;    // bitwise OR
x ^ 4;    // bitwise XOR
x << 4;   // left shift
x >> 4;   // signed right shift
x >>> 4;  // unsigned right shift

// In operator (has property)
x in { prop: 'value' };

// instanceof operator (is instanceof array)
x instanceof Array;
```


> alts: [`/binary`](./docs/binary.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
BinaryExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/binary-expression: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)
      >>> shift

      || butMaybe;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable

        > 3 ? 1

        + isVariable : isVariable;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2) ^ ((t - 1) >> 2) ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary-expression: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(((n|0x1F)<<2)^((n&0xFF)>>1)^((n^0xF)|0x1F)^(n>>>2))+1;
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/binary-expression: ["warn", [{"max":0}]] */
const funkyMaths = (xor = 6, shift = 2, butMaybe = 9) =>
  (xor ^ 0b1010)

      >>> shift

      || butMaybe;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":1}]] */
const radicalBinary = (isVariable = 1) => isVariable


        > 3 ? 1


        + isVariable : isVariable;

/* eslint empty-newlines/binary-expression: ["warn", [{"max":0,"inline":" "}]] */
const tooTrue = (t = 0) => {

  return !!(((t + 1) << 2)

      ^ ((t - 1) >> 2)

      ^ ((t * 2) | 4)
      ^ ((t / 2) & 4));
};

/* eslint empty-newlines/binary-expression: ["warn", [{"max":-1,"inline":""}]] */
const negativeNotNancy = (n = 0) => {
  return ~(
      ((n | 0x1F)

       << 2)

      ^ ((n & 0xFF) >> 1)
      ^ ((n ^ 0xF)
         | 0x1F)
      ^ (n

         >>> 2)
  ) + 1;
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** BinaryExpression interface
**Signature:**

```typescript
export interface BinaryExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| left     |           | Expression \| PrivateIdentifier |             |
| operator |           | ValueOf<BinaryOperatorToText>   |             |
| right    |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.BinaryExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-block-statement.ts -->
## `block-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `BlockStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
BlockStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** BlockStatement interface
**Signature:**

```typescript
export interface BlockStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| type     |           | AST_NODE_TYPES.BlockStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-break-statement.ts -->
## `break-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `BreakStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
BreakStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** BreakStatement interface
**Signature:**

```typescript
export interface BreakStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| label    |           | Identifier \| `null`            |             |
| type     |           | AST_NODE_TYPES.BreakStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-call-expression.ts -->
## `call-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `CallExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
CallExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/call-expression: ["warn", [{"max":0}]] */
const tofu = (i) => i + '. so kool.';
  tofu(
    'this is a call expression'
  );

/* eslint empty-newlines/call-expression: ["warn", [{"max":1}]] */
const words = ['hello', 'world'];
  const expressionInOneCall = words.map(word => (
    word.split('').reverse().join('')

  ));

/* eslint empty-newlines/call-expression: ["warn", [{"max":0,"inline":true}]] */
const addin = (a, b) => a + b;

const sumin = addin(5, 3);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/call-expression: ["warn", [{"max":0}]] */
const tofu = (i) => i + '. so kool.';
  tofu(

    'this is a call expression'

  );

/* eslint empty-newlines/call-expression: ["warn", [{"max":1}]] */
const words = ['hello', 'world'];
  const expressionInOneCall = words.map(word => (
    word.split('').reverse().join('')


  ));

/* eslint empty-newlines/call-expression: ["warn", [{"max":0,"inline":true}]] */
const addin = (a, b) => a + b;

const sumin = addin(5,

3);
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** CallExpression interface
**Signature:**

```typescript
export interface CallExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| optional      |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.CallExpression             |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-catch-clause.ts -->
## `catch-clause`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `CatchClause`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
CatchClause
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** CatchClause interface
**Signature:**

```typescript
export interface CatchClause extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | BlockStatement             |             |
| param    |           | BindingName \| `null`        |             |
| type     |           | AST_NODE_TYPES.CatchClause |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-chain-expression.ts -->
## `chain-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ChainExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ChainExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ChainExpression interface
**Signature:**

```typescript
export interface ChainExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| expression |           | ChainElement                   |             |
| type       |           | AST_NODE_TYPES.ChainExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-class-body.ts -->
## `class-body`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassBody
```

#### 🟢 Pass
```js
/* eslint empty-newlines/class-body: ["warn", [{"max":0}]] */
class WinnieThePooh {
  constructor() {
    this.name = 'pooh';
    this.honey = 'pot';
  }
  whoIsThere() {
    return this.name;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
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

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":false}]] */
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
```

#### 🔴 Fail
```js
/* eslint empty-newlines/class-body: ["warn", [{"max":0}]] */
class WinnieThePooh {


  constructor() {
    this.name = 'pooh';

    this.honey = 'pot';
  }


  whoIsThere() {



    return this.name;
  }
}

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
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

/* eslint empty-newlines/class-body: ["warn", [{"max":1,"whiteSpaceIsEmpty":false}]] */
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
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassBody interface
**Signature:**

```typescript
export interface ClassBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                     | Description |
| -------- | --------- | ------------------------ | ----------- |
| body     |           | ClassElement             |             |
| type     |           | AST_NODE_TYPES.ClassBody |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-class-declaration.ts -->
## `class-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassDeclaration type
**Signature:**

```typescript
export type ClassDeclaration = ClassDeclarationWithName | ClassDeclarationWithOptionalName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-class-expression.ts -->
## `class-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ClassExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ClassExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ClassExpression interface
**Signature:**

```typescript
export interface ClassExpression extends ClassBase 
```
**Extends:** ClassBase

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| abstract |           | `false`                          |             |
| declare  |           | `false`                          |             |
| type     |           | AST_NODE_TYPES.ClassExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-conditional-expression.ts -->
## `conditional-expression`

> alias: [`/ternary`](./docs/ternary.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ConditionalExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ConditionalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?

    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition
    ? righteousValue1
    : dynomiteValue2;
  return jamminResult;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?



    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition


    ? righteousValue1



    : dynomiteValue2;
  return jamminResult;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ConditionalExpression interface
**Signature:**

```typescript
export interface ConditionalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                 | Description |
| ---------- | --------- | ------------------------------------ | ----------- |
| alternate  |           | Expression                           |             |
| consequent |           | Expression                           |             |
| test       |           | Expression                           |             |
| type       |           | AST_NODE_TYPES.ConditionalExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-continue-statement.ts -->
## `continue-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ContinueStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ContinueStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ContinueStatement interface
**Signature:**

```typescript
export interface ContinueStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| label    |           | Identifier \| `null`               |             |
| type     |           | AST_NODE_TYPES.ContinueStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-debugger-statement.ts -->
## `debugger-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `DebuggerStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
DebuggerStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** DebuggerStatement interface
**Signature:**

```typescript
export interface DebuggerStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.DebuggerStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-decorator.ts -->
## `decorator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Decorator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Decorator
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Decorator interface
**Signature:**

```typescript
export interface Decorator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                     | Description |
| ---------- | --------- | ------------------------ | ----------- |
| expression |           | LeftHandSideExpression   |             |
| type       |           | AST_NODE_TYPES.Decorator |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-do-while-statement.ts -->
## `do-while-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `DoWhileStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
DoWhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/do-while-statement: ["warn", [{"max":0}]] */
let doThe = 0;
do {
  console.log('dew: ' + i);
  i++;
} while (i < 5);

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1}]] */
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      
      // whiteSpaceIsEmpty: false -> (default) -> so this is valid
      
      
      x--;
    } while(x > 7);

    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let doYo = 0;
  do {
    
    console.log('do the dew: ' + i);
    
    i++;
  } while (i < 5);
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/do-while-statement: ["warn", [{"max":0}]] */
let doThe = 0;
do {

  console.log('dew: ' + i);

  i++;
} while (i < 5);

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1}]] */
const clap = () => {

  let x = 10;
  do {
    do {
      console.log("Inner loop -> do you feel", x);

      
      // whiteSpaceIsEmpty: false -> (default) -> so this is valid
      
      
      x--;
    } while(x > 7);


    console.log("Outer loop -> like i do", x);
    x -= 2;
  } while(x > 0);



}

/* eslint empty-newlines/do-while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let doYo = 0;
  do {
    
    console.log('do the dew: ' + i);
    
    
    i++;
  } while (i < 5);
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** DoWhileStatement interface
**Signature:**

```typescript
export interface DoWhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| test     |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.DoWhileStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-empty-statement.ts -->
## `empty-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `EmptyStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
EmptyStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** EmptyStatement interface
**Signature:**

```typescript
export interface EmptyStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.EmptyStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-export.ts -->
## `export`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportNamedDeclaration`.Note, s: modified version of [`export-named-declaration`](./rule-export-named-declaration.ts) that only targets [`export-specifier`](./rule-export-specifier.ts) and ignores others like [`variable-declaration`](./rule-variable-declaration.ts) and [`export-named-declaration`](./rule-export-named-declaration.ts).

> alts: [`/export-named-declaration`](./docs/export-named-declaration.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportNamedDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/export: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,
    foo,
    bar
  };

/* eslint empty-newlines/export: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {

    you,

    foo,
  };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/export: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,


    foo,



    bar
  };

/* eslint empty-newlines/export: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {



    you,

    foo,
  };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type > ExportSpecifier type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-export-all-declaration.ts -->
## `export-all-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportAllDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportAllDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportAllDeclaration interface
**Signature:**

```typescript
export interface ExportAllDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                | Description                                                                  |
| ---------- | --------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                     | The assertions declared for the export.                                      |
| attributes |           | ImportAttribute                     | The attributes declared for the export.                                      |
| exported   |           | Identifier \| `null`                  | The name for the exported items (`as X`). ``null`` if no name is assigned. |
| exportKind |           | ExportKind                          | The kind of the export.                                                      |
| source     |           | StringLiteral                       | The source module being exported from.                                       |
| type       |           | AST_NODE_TYPES.ExportAllDeclaration |                                                                              |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-export-default-declaration.ts -->
## `export-default-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportDefaultDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportDefaultDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportDefaultDeclaration interface
**Signature:**

```typescript
export interface ExportDefaultDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                                    | Description                                                   |
| ----------- | --------- | --------------------------------------- | ------------------------------------------------------------- |
| declaration |           | DefaultExportDeclarations               | The declaration being exported.                               |
| exportKind  |           | 'value'                                 | The kind of the export. Always 'value' for default exports. |
| type        |           | AST_NODE_TYPES.ExportDefaultDeclaration |                                                               |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-export-named-declaration.ts -->
## `export-named-declaration`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportNamedDeclaration`.

> alts: [`/export`](./docs/export.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportNamedDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsNotIgnored =  () => {
    const a = 1;
    return a;
  }

  export {
    a,
    foo,
    bar
  };

/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {

    you,

    foo,
  };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":0}]] */
var a = 1;
  let foo = 2;
  const bar = 3;

  export const thisIsNotIgnored =  () => {
    const a = 1;


    return a;
  }

  export {
    a,


    foo,



    bar
  };

/* eslint empty-newlines/export-named-declaration: ["warn", [{"max":1}]] */
var you = 1;
  var foo = 2;

  export {



    you,

    foo,
  };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportNamedDeclaration type
**Signature:**

```typescript
export type ExportNamedDeclaration = ExportNamedDeclarationWithoutSourceWithMultiple | ExportNamedDeclarationWithoutSourceWithSingle | ExportNamedDeclarationWithSource;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-export-specifier.ts -->
## `export-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExportSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExportSpecifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExportSpecifier type
**Signature:**

```typescript
export type ExportSpecifier = ExportSpecifierWithIdentifierLocal | ExportSpecifierWithStringOrLiteralLocal;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-expression-statement.ts -->
## `expression-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ExpressionStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ExpressionStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ExpressionStatement interface
**Signature:**

```typescript
export interface ExpressionStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| directive  |           | string \| `undefined`                |             |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.ExpressionStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-for.ts -->
## `for`

#### Description
This rule limits the number of consecutive empty lines allowed within `ForStatement`, `ForInStatement` and `ForOfStatement`.Note, convenience/rule - targets [`for-statement`](./rule-for-statement.ts),[`for-in-statement`](./rule-for-in-statement.ts), and [`for-of-statement`](./rule-for-of-statement.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForStatement
ForInStatement
ForOfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)

    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))

      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))

        console.log(loop);
      }
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for (inside for-of)


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for (inside for-of))


      for (const loop in {[item[i]]: item[i]}) {
        // inside for (inside for-in (inside for (inside for-of)))


        console.log(loop);
      }
    }
  }
};
```




### ForStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** ForStatement interface
**Signature:**

```typescript
export interface ForStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | Statement                    |             |
| init     |           | Expression \| ForInitialiser | `null`        |
| test     |           | Expression \| `null`           |             |
| type     |           | AST_NODE_TYPES.ForStatement  |             |
| update   |           | Expression \| `null`           |             |



###  ForOfStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** ForOfStatement interface
**Signature:**

```typescript
export interface ForOfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| await    |           | boolean                       |             |
| body     |           | Statement                     |             |
| left     |           | ForOfInitialiser              |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForOfStatement |             |



###  ForInStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** ForInStatement interface
**Signature:**

```typescript
export interface ForInStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| left     |           | ForInitialiser                |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForInStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-for-in-statement.ts -->
## `for-in-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForInStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForInStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {

      console.log(item[i]);
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const j in rollerCoaster[i]) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const i in [ ['a'], ['b'], ['c'] ]) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-in-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverse = () => {
  const rollerCoaster = [ ['a'], ['b'], ['c'] ];
  for (const item of rollerCoaster) {
    // not inside the for-in scope




    for (const i in item) {


      console.log(item[i]);
    }
  }
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ForInStatement interface
**Signature:**

```typescript
export interface ForInStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| left     |           | ForInitialiser                |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForInStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-for-of-statement.ts -->
## `for-of-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForOfStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForOfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {
    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of

    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)

      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))

        console.log(loop);
      }
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function test() {
  const iterable = [1, 2, 3];
  for (const value of iterable) {
    console.log(value);
    
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    // 6flags 4ev3r
    for (const loopDeLoop of rollerCoaster) {

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (const rollerCoaster of [ ['a'], ['b'], ['c'] ]) {

    for (let i = 0; i < rollerCoaster.length; i++) {
      // inside the for-of scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)


      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))


        console.log(loop);
      }
    }
  }
};

/* eslint empty-newlines/for-of-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function test() {
  const iterable = [1, 2, 3];
  for (const value of iterable) {
    console.log(value);
    
    

  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ForOfStatement interface
**Signature:**

```typescript
export interface ForOfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| await    |           | boolean                       |             |
| body     |           | Statement                     |             |
| left     |           | ForOfInitialiser              |             |
| right    |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ForOfStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-for-statement.ts -->
## `for-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `ForStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ForStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/for-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {
      console.log(rollerCoaster[i][j]);
    }
  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {
    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];
      console.log(loopDeLoop);
    }
  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)

      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))

        console.log(loop);
      }
    }
  }
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/for-statement: ["warn", [{"max":0}]] */
const forLoopMyForLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    // 6flags 4ev3r
    for (let j = 0; j < rollerCoaster[i].length; j++) {

      console.log(rollerCoaster[i][j]);
    }

  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const forLoopMyLoop = () => {
  for (let i = 0; i < [ ['a'], ['b'], ['c'] ].length; i++) {

    for (const loopDeLoop of rollerCoaster[i]) {
      // inside the for scope
      const loopDeLoop = rollerCoaster[i];

      console.log(loopDeLoop);
    }

  }
};

/* eslint empty-newlines/for-statement: ["warn", [{"max":1}]] */
const forLoopMyLoopReverseIng = () => {
  const rollerCoaster = [ [ ['a'] ], [ ['b'] ], [ ['c'] ] ];
  for (const item of rollerCoaster) {
    // inside for-of


    for (let i = 0; i < item.length; i++) {
      // inside for (inside for-of)


      for (const loop in {[item[i]]: item[i]}) {
        // inside for-in (inside for (inside for-of))


        console.log(loop);
      }
    }
  }
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ForStatement interface
**Signature:**

```typescript
export interface ForStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | Statement                    |             |
| init     |           | Expression \| ForInitialiser | `null`        |
| test     |           | Expression \| `null`           |             |
| type     |           | AST_NODE_TYPES.ForStatement  |             |
| update   |           | Expression \| `null`           |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-function.ts -->
## `function`

#### Description
This rule limits the number of consecutive empty lines allowed within `FunctionDeclaration`, `FunctionExpression` and `ArrowFunctionExpression`.Note, targets the [`block-statement`](./rule-block-statement.ts) (body) of [`function-declaration`](./rule-function-declaration.ts), [`function-expression`](./rule-function-expression.ts), and [`arrow-function-expression`](./rule-arrow-function-expression.ts) and can/should be used with both the [`function-parameters`](./rule-function-parameters.ts) and `return` rules.

> alts: [`/arrow-function-expression`](./docs/arrow-function-expression.md), [`/function-expression`](./docs/function-expression.md), [`/function-declaration`](./docs/function-declaration.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionDeclaration
FunctionExpression
ArrowFunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function: ["warn", [{"max":1}]] */
function funkyFunction() {
  const groovyVar = 1;
  const radArray = [
  'ArrayExpression in BlockStatement',

  true,
];

  return groovyVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0}]] */
function righteousFunk() {
  let jamminVar = 1;
  for (let i = 0; i < 10; i++) {
    ++jamminVar;
    const inAFunk = (icount) => {
      return icount + i;
    }
    jamminVar = inAFunk(i);
  }
  return jamminVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0,"inline":"\n  // yo, tom, clean up your damn code\n  "}]] */
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');
  // yo, tom, clean up your damn code
  return res;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function: ["warn", [{"max":1}]] */
function funkyFunction() {
  const groovyVar = 1;
  const radArray = [
  'ArrayExpression in BlockStatement',


  true,
];


  return groovyVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0}]] */
function righteousFunk() {
  let jamminVar = 1;


  for (let i = 0; i < 10; i++) {
    ++jamminVar;
    const inAFunk = (icount) => {


      return icount + i;

    }


    jamminVar = inAFunk(i);
  }

  return jamminVar;
}

/* eslint empty-newlines/function: ["warn", [{"max":0,"inline":"\n  // yo, tom, clean up your damn code\n  "}]] */
// you should not do this, but you can
const sillyPad = (val = '', pad = 0) => {
  const res = String(val).padEnd(pad, ' ');


  return res;
}
```




### ArrowFunctionExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** ArrowFunctionExpression interface
**Signature:**

```typescript
export interface ArrowFunctionExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description |
| -------------- | --------- | --------------------------------------- | ----------- |
| async          |           | boolean                                 |             |
| body           |           | BlockStatement \| Expression            |             |
| expression     |           | boolean                                 |             |
| generator      |           | boolean                                 |             |
| id             |           | `null`                                    |             |
| params         |           | Parameter                               |             |
| returnType     |           | TSTypeAnnotation \| `undefined`           |             |
| type           |           | AST_NODE_TYPES.ArrowFunctionExpression  |             |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` |             |



###  FunctionExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** FunctionExpression interface
**Signature:**

```typescript
export interface FunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| body       |           | BlockStatement                    |             |
| expression |           | `false`                             |             |
| type       |           | AST_NODE_TYPES.FunctionExpression |             |



###  FunctionDeclaration - AST Spec Signature (typescript-eslint)
#

**Full Name:** FunctionDeclaration type
**Signature:**

```typescript
export type FunctionDeclaration = FunctionDeclarationWithName | FunctionDeclarationWithOptionalName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-function-declaration.ts -->
## `function-declaration`

#### Description
This rule limits the number of consecutive empty lines allowed within a `FunctionDeclaration`.

> alts: [`/function`](./docs/function.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-declaration: ["warn", [{"max":0}]] */
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,
    // this is part of the FunctionDeclaration
    joe].join(' ') : yo;
}

/* eslint empty-newlines/function-declaration: ["warn", [{"max":1}]] */
function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {

        yield i;

    }

}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-declaration: ["warn", [{"max":0}]] */
// FunctionDeclaration targets the entire Declaration
// unlike the /function rule which only targets the BlockStatement
function iNotOk(yo, joe) {
    return joe ? [yo,

    // this is part of the FunctionDeclaration

    joe].join(' ') : yo;
}

/* eslint empty-newlines/function-declaration: ["warn", [{"max":1}]] */
function* moneyPrinter(max = 1 / 0) {

    for (let i = 1; i <= max; i++) {


        yield i;


    }


}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionDeclaration type
**Signature:**

```typescript
export type FunctionDeclaration = FunctionDeclarationWithName | FunctionDeclarationWithOptionalName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-function-expression.ts -->
## `function-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `FunctionExpression`.

> alts: [`/function`](./docs/function.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-expression: ["warn", [{"max":0}]] */
const factorial = function computeFactorial(n) {
  if (n <= 1)
      return 1;
  return n * computeFactorial(n - 1);
};

/* eslint empty-newlines/function-expression: ["warn", [{"max":1}]] */
(function() {

  const message = "Im IIFE about this function";

  console.log(message);

})();
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-expression: ["warn", [{"max":0}]] */
const factorial = function computeFactorial(n) {
  if (n <= 1)

      return 1;

  return n * computeFactorial(n - 1);
};

/* eslint empty-newlines/function-expression: ["warn", [{"max":1}]] */
(function() {


  const message = "Im IIFE about this function";


  console.log(message);


})();
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** FunctionExpression interface
**Signature:**

```typescript
export interface FunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| body       |           | BlockStatement                    |             |
| expression |           | `false`                             |             |
| type       |           | AST_NODE_TYPES.FunctionExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-function-parameters.ts -->
## `function-parameters`

#### Description
This rule limits the number of consecutive empty lines allowed within `FunctionDeclaration`, `FunctionExpression` and `ArrowFunctionExpression`.Note, designed to work work in tandem with the [`function`](./rule-function.ts) rule implementation which targets the [`block-statement`](./rule-block-statement.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
FunctionDeclaration
FunctionExpression
ArrowFunctionExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/function-parameters: ["warn", [{"max":0}]] */
function harem(
  baron,
  karen
) {
  const a = 1;
  return a;
}

/* eslint empty-newlines/function-parameters: ["warn", [{"max":1}]] */
const heron = (
  baron,

  karen
) => {
  const a = 1;
  return a;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/function-parameters: ["warn", [{"max":0}]] */
function harem(
  baron,

  karen
) {
  const a = 1;
  return a;
}

/* eslint empty-newlines/function-parameters: ["warn", [{"max":1}]] */
const heron = (
  baron,


  karen
) => {
  const a = 1;
  return a;
}
```

#### No AST Spec Signature

This is custom rule designed to work work in tandem with the [`function`](./rule-function.ts) rule
implementation which targets the [`block-statement`](./rule-block-statement.ts).

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-identifier.ts -->
## `identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `Identifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Identifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Identifier interface
**Signature:**

```typescript
export interface Identifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| name           |           | string                        |             |
| optional       |           | boolean                       |             |
| type           |           | AST_NODE_TYPES.Identifier     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-if.ts -->
## `if`

> alias: [`/if-statement`](./docs/if-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `IfStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
IfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {

    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {
    return a + 1
  }
  return a;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** IfStatement interface
**Signature:**

```typescript
export interface IfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                       | Description |
| ---------- | --------- | -------------------------- | ----------- |
| alternate  |           | Statement \| `null`          |             |
| consequent |           | Statement                  |             |
| test       |           | Expression                 |             |
| type       |           | AST_NODE_TYPES.IfStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-if-statement.ts -->
## `if-statement`

> alias: [`/if`](./docs/if.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `IfStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
IfStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {

    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {
    return a + 1
  }
  return a;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/if-statement: ["warn", [{"max":1}]] */
const ifIShouldDieBeforeIWake = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}

/* eslint empty-newlines/if-statement: ["warn", [{"max":0}]] */
const iPrayIPrayedToTheRightGod = () => {
  const a = 1;
  if (a) {


    return a + 1
  }
  return a;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** IfStatement interface
**Signature:**

```typescript
export interface IfStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                       | Description |
| ---------- | --------- | -------------------------- | ----------- |
| alternate  |           | Statement \| `null`          |             |
| consequent |           | Statement                  |             |
| test       |           | Expression                 |             |
| type       |           | AST_NODE_TYPES.IfStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-import.ts -->
## `import`

#### Description
This rule limits the number of consecutive empty lines allowed within `ImportDeclaration` and `ImportExpression`.Note, convenience/rule - targets [`import-declaration`](./rule-import-declaration.ts) and [`import-expression`](./rule-import-expression.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportDeclaration
ImportExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/import: ["warn", [{"max":0}]] */
import {
  useTests,
  ohNo,
  // comment
  // are 
  // ok
} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/import: ["warn", [{"max":0}]] */
import {
  useTests,


  ohNo,
  // comment
  // are 
  // ok


} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```




### ImportDeclaration - AST Spec Signature (typescript-eslint)
#

**Full Name:** ImportDeclaration interface
**Signature:**

```typescript
export interface ImportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description                                                                                                                                                                                  |
| ---------- | --------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                  | The assertions declared for the export.                                                                                                                                                      |
| attributes |           | ImportAttribute                  | The attributes declared for the export.                                                                                                                                                      |
| importKind |           | ImportKind                       | The kind of the import.                                                                                                                                                                      |
| source     |           | StringLiteral                    | The source module being imported from.                                                                                                                                                       |
| specifiers |           | ImportClause                     | The specifiers being imported. If this is an empty array then either there are no specifiers: ``` import {} from 'mod'; ``` Or it is a side-effect import: ``` import 'mod'; ``` |
| type       |           | AST_NODE_TYPES.ImportDeclaration |                                                                                                                                                                                              |



###  ImportExpression - AST Spec Signature (typescript-eslint)
#

**Full Name:** ImportExpression interface
**Signature:**

```typescript
export interface ImportExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description                                      |
| ---------- | --------- | ------------------------------- | ------------------------------------------------ |
| attributes |           | Expression \| `null`              | The attributes declared for the dynamic import.  |
| options    |           | Expression \| `null`              | The options bag declared for the dynamic import. |
| source     |           | Expression                      |                                                  |
| type       |           | AST_NODE_TYPES.ImportExpression |                                                  |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-import-attribute.ts -->
## `import-attribute`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportAttribute
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportAttribute interface
**Signature:**

```typescript
export interface ImportAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| key      |           | Identifier \| Literal          |             |
| type     |           | AST_NODE_TYPES.ImportAttribute |             |
| value    |           | Literal                        |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-import-declaration.ts -->
## `import-declaration`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportDeclaration`.

> alts: [`/import`](./docs/import.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/import-declaration: ["warn", [{"max":0}]] */
import {
  useTests,
  ohNo,
  // comment
  // are 
  // ok
} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/import-declaration: ["warn", [{"max":0}]] */
import {
  useTests,


  ohNo,
  // comment
  // are 
  // ok


} from 'radModule';
import './styles.css';

function MyTest() {
  return true
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportDeclaration interface
**Signature:**

```typescript
export interface ImportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description                                                                                                                                                                                  |
| ---------- | --------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| assertions |           | ImportAttribute                  | The assertions declared for the export.                                                                                                                                                      |
| attributes |           | ImportAttribute                  | The attributes declared for the export.                                                                                                                                                      |
| importKind |           | ImportKind                       | The kind of the import.                                                                                                                                                                      |
| source     |           | StringLiteral                    | The source module being imported from.                                                                                                                                                       |
| specifiers |           | ImportClause                     | The specifiers being imported. If this is an empty array then either there are no specifiers: ``` import {} from 'mod'; ``` Or it is a side-effect import: ``` import 'mod'; ``` |
| type       |           | AST_NODE_TYPES.ImportDeclaration |                                                                                                                                                                                              |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-import-default-specifier.ts -->
## `import-default-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportDefaultSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportDefaultSpecifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportDefaultSpecifier interface
**Signature:**

```typescript
export interface ImportDefaultSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                  | Description |
| -------- | --------- | ------------------------------------- | ----------- |
| local    |           | Identifier                            |             |
| type     |           | AST_NODE_TYPES.ImportDefaultSpecifier |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-import-expression.ts -->
## `import-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportExpression`.

> alts: [`/import`](./docs/import.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/import-expression: ["warn", [{"max":0}]] */
function MyTest() {
  import(
  'groovyModule'
  );
  return true
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/import-expression: ["warn", [{"max":0}]] */
function MyTest() {
  import(


  'groovyModule'


  );
  return true
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportExpression interface
**Signature:**

```typescript
export interface ImportExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description                                      |
| ---------- | --------- | ------------------------------- | ------------------------------------------------ |
| attributes |           | Expression \| `null`              | The attributes declared for the dynamic import.  |
| options    |           | Expression \| `null`              | The options bag declared for the dynamic import. |
| source     |           | Expression                      |                                                  |
| type       |           | AST_NODE_TYPES.ImportExpression |                                                  |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-import-namespace-specifier.ts -->
## `import-namespace-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportNamespaceSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportNamespaceSpecifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportNamespaceSpecifier interface
**Signature:**

```typescript
export interface ImportNamespaceSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                    | Description |
| -------- | --------- | --------------------------------------- | ----------- |
| local    |           | Identifier                              |             |
| type     |           | AST_NODE_TYPES.ImportNamespaceSpecifier |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-import-specifier.ts -->
## `import-specifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `ImportSpecifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ImportSpecifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ImportSpecifier interface
**Signature:**

```typescript
export interface ImportSpecifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| imported   |           | Identifier \| StringLiteral    |             |
| importKind |           | ImportKind                     |             |
| local      |           | Identifier                     |             |
| type       |           | AST_NODE_TYPES.ImportSpecifier |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx.ts -->
## `jsx`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXElement` and `JSXFragment`.Note, convenience/rule - targets [`jsx-element`](./rule-jsx-element.ts) and [`jsx-fragment`](./rule-jsx-fragment.ts).

> alts: [`/jsx-element`](./docs/jsx-element.md), [`/jsx-fragment`](./docs/jsx-fragment.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXElement
JSXFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>
    <h1>{props.title}</h1>
  </div>
};

/* eslint empty-newlines/jsx: ["warn", [{"max":1}]] */
function ButFragMeWhy() {
  return (
    <>

      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>

    <h1>{props.title}</h1>

  </div>
};

/* eslint empty-newlines/jsx: ["warn", [{"max":1}]] */
function ButFragMeWhy() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```




### JSXElement - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXElement interface
**Signature:**

```typescript
export interface JSXElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| children       |           | JSXChild                  |             |
| closingElement |           | JSXClosingElement \| `null` |             |
| openingElement |           | JSXOpeningElement         |             |
| type           |           | AST_NODE_TYPES.JSXElement |             |



###  JSXFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXFragment interface
**Signature:**

```typescript
export interface JSXFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property        | Modifiers | Type                       | Description |
| --------------- | --------- | -------------------------- | ----------- |
| children        |           | JSXChild                   |             |
| closingFragment |           | JSXClosingFragment         |             |
| openingFragment |           | JSXOpeningFragment         |             |
| type            |           | AST_NODE_TYPES.JSXFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-attribute.ts -->
## `jsx-attribute`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXAttribute
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXAttribute interface
**Signature:**

```typescript
export interface JSXAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |      |
| -------- | --------- | ---------------------------------- | ----------- | ---- |
| name     |           | JSXIdentifier \| JSXNamespacedName |             |      |
| type     |           | AST_NODE_TYPES.JSXAttribute        |             |      |
| value    |           | JSXElement \| JSXExpression        | Literal     | `null` |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-closing.ts -->
## `jsx-closing`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXClosingElement` and `JSXClosingFragment`.Note, convenience/rule - targets [`jsx-closing-element`](./rule-jsx-closing-element.ts) and [`jsx-closing-fragment`](./rule-jsx-closing-fragment.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXClosingElement
JSXClosingFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div>)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3< /h1>

  </div >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div



  >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3<




    /h1>

  </div

  >)
};

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );

/* eslint empty-newlines/jsx-closing: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );
```




### JSXClosingElement - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXClosingElement interface
**Signature:**

```typescript
export interface JSXClosingElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | JSXTagNameExpression             |             |
| type     |           | AST_NODE_TYPES.JSXClosingElement |             |



###  JSXClosingFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXClosingFragment interface
**Signature:**

```typescript
export interface JSXClosingFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXClosingFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-closing-element.ts -->
## `jsx-closing-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXClosingElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXClosingElement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div>)
};

/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3< /h1>

  </div >)
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":""}]] */
const TooManyLines = () => {
  return (<div>


    <h1>Too many line breaks1</h1>

  </div



  >)
};

/* eslint empty-newlines/jsx-closing-element: ["warn", [{"max":-1,"inline":true}]] */
const TooManyLines = () => {
  return (<div

  >


    <h1

    >Too many line breaks3<




    /h1>

  </div

  >)
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXClosingElement interface
**Signature:**

```typescript
export interface JSXClosingElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | JSXTagNameExpression             |             |
| type     |           | AST_NODE_TYPES.JSXClosingElement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-closing-fragment.ts -->
## `jsx-closing-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXClosingFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXClosingFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":""}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":""}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

  />
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":true}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );

/* eslint empty-newlines/jsx-closing-fragment: ["warn", [{"max":-1,"inline":"","whiteSpaceIsEmpty":false}]] */
const InlineSpace = () =>
  (
  <>

    <h2>No more gaps!</h2>
  <

                                                                        /

                                                                        >
  );
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXClosingFragment interface
**Signature:**

```typescript
export interface JSXClosingFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXClosingFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-element.ts -->
## `jsx-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXElement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-element: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>
    <h1>{props.title}</h1>
  </div>
};

/* eslint empty-newlines/jsx-element: ["warn", [{"max":1}]] */
function CustomMyJsx() {
  return (
    <Custom>

      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-element: ["warn", [{"max":0}]] */
const JsxMyXsj = (props) => {
  return <div>

    <h1>{props.title}</h1>

  </div>
};

/* eslint empty-newlines/jsx-element: ["warn", [{"max":1}]] */
function CustomMyJsx() {
  return (
    <Custom>


      <h1>Hello</h1>
      <p>This is a custom element.</p>
    </Custom>
  );
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXElement interface
**Signature:**

```typescript
export interface JSXElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| children       |           | JSXChild                  |             |
| closingElement |           | JSXClosingElement \| `null` |             |
| openingElement |           | JSXOpeningElement         |             |
| type           |           | AST_NODE_TYPES.JSXElement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-empty-expression.ts -->
## `jsx-empty-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXEmptyExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXEmptyExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0}]] */
const SticksAndStones = () => {
  return <div>
    {
      /*
      break my bones
      */
    }
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":1}]] */
const MiddleBreak = () => {
  return <div>
    {/*

give me a break
         a middle break

    */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":""}]] */
const TrulyEmpty = () => <inside>
  {}
</inside>;

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":true}]] */
const BreakMyLine = () => {
  return <div>
    {/* No Breaks */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":"   "}]] */
const BreakMyStars = () => {
  return <div>
    {   /*   With Thrice The Space   */   }
  </div>;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0}]] */
const SticksAndStones = () => {
  return <div>
    {

      /*

      break my bones

      */

    }
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":1}]] */
const MiddleBreak = () => {
  return <div>
    {/*




give me a break
         a middle break

    */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":""}]] */
const TrulyEmpty = () => <inside>
  {


  }
</inside>;

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":true}]] */
const BreakMyLine = () => {
  return <div>
    {/*

    No Breaks */}
  </div>;
}

/* eslint empty-newlines/jsx-empty-expression: ["warn", [{"max":0,"inline":"   "}]] */
const BreakMyStars = () => {
  return <div>
    {

      /*

      With Thrice The Space

      */

    }
  </div>;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXEmptyExpression interface
**Signature:**

```typescript
export interface JSXEmptyExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXEmptyExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-expression-container.ts -->
## `jsx-expression-container`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXExpressionContainer`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXExpressionContainer
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0}]] */
const Obstructionist = () => (
  <div>
    {/*
    A comment is an EmptyExpression in an ExpressionContainer
     */}

    {
      // not today
      "decreed the antagonist, not today"
    }
  </div>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":1}]] */
const ExpressionError = () => (
  <>
    {
      // Commented area

      "Spacing issue"
    }
  </>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0,"inline":true}]] */
const ContainerYourExpression = () => {
  return (
    <div>
      { 'the protagonist exclaimed' }
    </div>
  );
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0}]] */
const Obstructionist = () => (
  <div>
    {/*

    A comment is an EmptyExpression in an ExpressionContainer

     */}

    {
      // not today


      "decreed the antagonist, not today"
    }
  </div>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":1}]] */
const ExpressionError = () => (
  <>
    {
      // Commented area



      "Spacing issue"
    }
  </>
);

/* eslint empty-newlines/jsx-expression-container: ["warn", [{"max":0,"inline":true}]] */
const ContainerYourExpression = () => {
  return (
    <div>
      {

        'the protagonist exclaimed'

      }
    </div>
  );
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXExpressionContainer interface
**Signature:**

```typescript
export interface JSXExpressionContainer extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                  | Description |
| ---------- | --------- | ------------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression      |             |
| type       |           | AST_NODE_TYPES.JSXExpressionContainer |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-fragment.ts -->
## `jsx-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":0}]] */
const JsxMyFragment = (props) => {
  return <>
    <h1>{props.title}</h1>
  </>
};

/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":1}]] */
function Fraggin() {
  return (
    <>

      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":0}]] */
const JsxMyFragment = (props) => {
  return <>

    <h1>{props.title}</h1>

  </>
};

/* eslint empty-newlines/jsx-fragment: ["warn", [{"max":1}]] */
function Fraggin() {
  return (
    <>


      <h1>Hello</h1>
      <p>This is a fragment.</p>
    </>
  );
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXFragment interface
**Signature:**

```typescript
export interface JSXFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property        | Modifiers | Type                       | Description |
| --------------- | --------- | -------------------------- | ----------- |
| children        |           | JSXChild                   |             |
| closingFragment |           | JSXClosingFragment         |             |
| openingFragment |           | JSXOpeningFragment         |             |
| type            |           | AST_NODE_TYPES.JSXFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-identifier.ts -->
## `jsx-identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXIdentifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXIdentifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXIdentifier interface
**Signature:**

```typescript
export interface JSXIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| name     |           | string                       |             |
| type     |           | AST_NODE_TYPES.JSXIdentifier |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-member-expression.ts -->
## `jsx-member-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXMemberExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXMemberExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXMemberExpression interface
**Signature:**

```typescript
export interface JSXMemberExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| object   |           | JSXTagNameExpression               |             |
| property |           | JSXIdentifier                      |             |
| type     |           | AST_NODE_TYPES.JSXMemberExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-namespaced-name.ts -->
## `jsx-namespaced-name`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXNamespacedName`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXNamespacedName
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXNamespacedName interface
**Signature:**

```typescript
export interface JSXNamespacedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                             | Description |
| --------- | --------- | -------------------------------- | ----------- |
| name      |           | JSXIdentifier                    |             |
| namespace |           | JSXIdentifier                    |             |
| type      |           | AST_NODE_TYPES.JSXNamespacedName |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-opening.ts -->
## `jsx-opening`

#### Description
This rule limits the number of consecutive empty lines allowed within `JSXOpeningElement` and `JSXOpeningFragment`.Note, convenience/rule - targets [`jsx-opening-element`](./rule-jsx-opening-element.ts) and [`jsx-opening-fragment`](./rule-jsx-opening-fragment.ts).

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXOpeningElement
JSXOpeningFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <
  div
  className="yolo"
  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div

    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div


    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```




### JSXOpeningElement - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXOpeningElement interface
**Signature:**

```typescript
export interface JSXOpeningElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| attributes    |           | (JSXAttribute \| JSXSpreadAttribute)      |             |
| name          |           | JSXTagNameExpression                      |             |
| selfClosing   |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.JSXOpeningElement          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |



###  JSXOpeningFragment - AST Spec Signature (typescript-eslint)
#

**Full Name:** JSXOpeningFragment interface
**Signature:**

```typescript
export interface JSXOpeningFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXOpeningFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-opening-element.ts -->
## `jsx-opening-element`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXOpeningElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXOpeningElement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <
  div
  className="yolo"
  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div

    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <h1>This should be cleaned up.</h1>
  </div

  >
);

/* eslint empty-newlines/jsx-opening-element: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <div


    className="over-spaced">
    <p>Too much breathing room here.</p>
  </div>
);
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXOpeningElement interface
**Signature:**

```typescript
export interface JSXOpeningElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| attributes    |           | (JSXAttribute \| JSXSpreadAttribute)      |             |
| name          |           | JSXTagNameExpression                      |             |
| selfClosing   |           | boolean                                   |             |
| type          |           | AST_NODE_TYPES.JSXOpeningElement          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-opening-fragment.ts -->
## `jsx-opening-fragment`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXOpeningFragment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXOpeningFragment
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <
    >This should be cleaned up.</

    >
  </div

  >
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <

    >
    <p className="over-spaced">Too much breathing room here.</p>
  </>
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0,"inline":""}]] */
const SpacingNightmareInlineSoft = () =>
  (
    <>

      <>
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":-1,"inline":""}]] */
const SpacingNightmareInlineHard = () =>
  (
    <>

      <>
        <>
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0}]] */
const OneExtraLine = () => (
  <

  div
  className="yolo"

  >
    <

    >This should be cleaned up.</

    >
  </div

  >
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":1}]] */
const DoubleTrouble = () => (
  <


    >
    <p className="over-spaced">Too much breathing room here.</p>
  </>
);

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":0,"inline":""}]] */
const SpacingNightmareInlineSoft = () =>
  (
    <

    >

      <


        >
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );

/* eslint empty-newlines/jsx-opening-fragment: ["warn", [{"max":-1,"inline":""}]] */
const SpacingNightmareInlineHard = () =>
  (
    <

    >

      <


        >
        <
        >
          <p className="spacing-errors">we got issue - inline hard</p>
        </>
      </>
    </>
  );
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXOpeningFragment interface
**Signature:**

```typescript
export interface JSXOpeningFragment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.JSXOpeningFragment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-jsx-spread-attribute.ts -->
## `jsx-spread-attribute`

#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXSpreadAttribute`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXSpreadAttribute
```

#### 🟢 Pass
```js
/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {

                                                                  ...handlers

}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {...handlers}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {
                                                                  ...handlers
}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":2,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {

                                                                  ...handlers

}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":true}]] */
const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
  const NotSureWhyYouWouldWriteThis = () => (
    <nav 
      { ...spreadProps }>
      Menu
    </nav>
  );
```

#### 🔴 Fail
```js
/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...

                                                                  handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":1,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":2,"inline":""}]] */
const handlers = { onClick: handleClick, onMouseOver: handleHover };
  const ButtonMyButton = () => (
    <button

      {



                                                                  ...handlers




}>
      Clickable Button
    </button>
  );

/* eslint empty-newlines/jsx-spread-attribute: ["warn", [{"max":0,"inline":true}]] */
const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
  const NotSureWhyYouWouldWriteThis = () => (
    <nav 
      {

        ...spreadProps

      }>
      Menu
    </nav>
  );
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXSpreadAttribute interface
**Signature:**

```typescript
export interface JSXSpreadAttribute extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| argument |           | Expression                        |             |
| type     |           | AST_NODE_TYPES.JSXSpreadAttribute |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-spread-child.ts -->
## `jsx-spread-child`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXSpreadChild`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXSpreadChild
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXSpreadChild interface
**Signature:**

```typescript
export interface JSXSpreadChild extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                             | Description |
| ---------- | --------- | -------------------------------- | ----------- |
| expression |           | Expression \| JSXEmptyExpression |             |
| type       |           | AST_NODE_TYPES.JSXSpreadChild    |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-jsx-text.ts -->
## `jsx-text`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `JSXText`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
JSXText
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** JSXText interface
**Signature:**

```typescript
export interface JSXText extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                   | Description |
| -------- | --------- | ---------------------- | ----------- |
| raw      |           | string                 |             |
| type     |           | AST_NODE_TYPES.JSXText |             |
| value    |           | string                 |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-labeled-statement.ts -->
## `labeled-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `LabeledStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
LabeledStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** LabeledStatement interface
**Signature:**

```typescript
export interface LabeledStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| label    |           | Identifier                      |             |
| type     |           | AST_NODE_TYPES.LabeledStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-literal.ts -->
## `literal`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Literal`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Literal
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Literal type
**Signature:**

```typescript
export type Literal = BigIntLiteral | BooleanLiteral | NullLiteral | NumberLiteral | RegExpLiteral | StringLiteral;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-logical-expression.ts -->
## `logical-expression`

#### Description
This rule limits the number of consecutive empty lines allowed within a `LogicalExpression`.

> alts: [`/binary`](./docs/binary.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
LogicalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/logical-expression: ["warn", [{"max":0,"inline":true}]] */
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser && hasCompletedTutorial) || hasPremiumSubscription;

/* eslint empty-newlines/logical-expression: ["warn", [{"max":1,"inline":true}]] */
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn
  || hasAdminRole;
```

#### 🔴 Fail
```js
/* eslint empty-newlines/logical-expression: ["warn", [{"max":0,"inline":true}]] */
const isValidUser = true;
const hasCompletedTutorial = false;
const hasPremiumSubscription = true;
const canAccessFeature = (isValidUser

  && hasCompletedTutorial)


  || hasPremiumSubscription;

/* eslint empty-newlines/logical-expression: ["warn", [{"max":1,"inline":true}]] */
const isLoggedIn = true;
const hasAdminRole = false;
const yoloAccessAdminPanel = isLoggedIn



  || hasAdminRole;
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** LogicalExpression interface
**Signature:**

```typescript
export interface LogicalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| left     |           | Expression                       |             |
| operator |           | `&&` \| `??` \| `\|\|`           |             |
| right    |           | Expression                       |             |
| type     |           | AST_NODE_TYPES.LogicalExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-member-expression.ts -->
## `member-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MemberExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MemberExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** MemberExpression type
**Signature:**

```typescript
export type MemberExpression = MemberExpressionComputedName | MemberExpressionNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-meta-property.ts -->
## `meta-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MetaProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MetaProperty
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** MetaProperty interface
**Signature:**

```typescript
export interface MetaProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| meta     |           | Identifier                  |             |
| property |           | Identifier                  |             |
| type     |           | AST_NODE_TYPES.MetaProperty |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-method-definition.ts -->
## `method-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `MethodDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
MethodDefinition
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** MethodDefinition type
**Signature:**

```typescript
export type MethodDefinition = MethodDefinitionComputedName | MethodDefinitionNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-new-expression.ts -->
## `new-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `NewExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
NewExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** NewExpression interface
**Signature:**

```typescript
export interface NewExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| arguments     |           | CallExpressionArgument                    |             |
| callee        |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.NewExpression              |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-object.ts -->
## `object`

> alias: [`/object-expression`](./docs/object-expression.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,

  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,
  b: 2,
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,


  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,


  b: 2,
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectExpression interface
**Signature:**

```typescript
export interface ObjectExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description |
| ---------- | --------- | ------------------------------- | ----------- |
| properties |           | ObjectLiteralElement            |             |
| type       |           | AST_NODE_TYPES.ObjectExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-object-assignment.ts -->
## `object-assignment`

> alias: [`/object-pattern`](./docs/object-pattern.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,

  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {
  a,
  b,
} = obj;
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,


  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {

        a,



        b,

      } = obj;
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectPattern interface
**Signature:**

```typescript
export interface ObjectPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| optional       |           | boolean                       |             |
| properties     |           | (Property \| RestElement)     |             |
| type           |           | AST_NODE_TYPES.ObjectPattern  |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-object-expression.ts -->
## `object-expression`

> alias: [`/object`](./docs/object.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,

  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,
  b: 2,
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-expression: ["warn", [{"max":1}]] */
const boogieObject = {
  a: 1,


  b: 2,
};

/* eslint empty-newlines/object-expression: ["warn", [{"max":0}]] */
const dynomiteObject = {
  a: 1,


  b: 2,
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectExpression interface
**Signature:**

```typescript
export interface ObjectExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                            | Description |
| ---------- | --------- | ------------------------------- | ----------- |
| properties |           | ObjectLiteralElement            |             |
| type       |           | AST_NODE_TYPES.ObjectExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-object-pattern.ts -->
## `object-pattern`

> alias: [`/object-assignment`](./docs/object-assignment.md)

#### Description
This rule limits the number of consecutive empty lines allowed within an `ObjectPattern`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ObjectPattern
```

#### 🟢 Pass
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,

  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {
  a,
  b,
} = obj;
```

#### 🔴 Fail
```js
/* eslint empty-newlines/object-pattern: ["warn", [{"max":1}]] */
const {
  a,


  b,
} = obj;

/* eslint empty-newlines/object-pattern: ["warn", [{"max":0}]] */
const {

        a,



        b,

      } = obj;
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ObjectPattern interface
**Signature:**

```typescript
export interface ObjectPattern extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| decorators     |           | Decorator                     |             |
| optional       |           | boolean                       |             |
| properties     |           | (Property \| RestElement)     |             |
| type           |           | AST_NODE_TYPES.ObjectPattern  |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-private-identifier.ts -->
## `private-identifier`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `PrivateIdentifier`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
PrivateIdentifier
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** PrivateIdentifier interface
**Signature:**

```typescript
export interface PrivateIdentifier extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| name     |           | string                           |             |
| type     |           | AST_NODE_TYPES.PrivateIdentifier |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-program.ts -->
## `program`

#### Description
This rule limits the number of consecutive empty lines allowed within a `Program`.Note, this rule targets the entire program, well rather, the entire file.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Program
```

#### 🟢 Pass
```js
/* eslint empty-newlines/program: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();
  const danceSteps = [];
  tune.toggle();
  // Fill the dance steps array using the for loop
  for (let i = 0; i < 10; i++) {
    danceSteps.push(tune.getDanceMove(i));
  }
  function testFunction() {
    return Math.random() > 0.5 ? 'graceful' : 'elegant';
  }
  const danceStyle = testFunction();
  // Add dance mood based on conditions
  let mood = '';
  if (tune.play) {
    mood = 'joyfully';
  } else if (testFunction() && tune.play) {
    mood = 'enthusiastically';
  }
  if (!tune.play) {
    mood = 'pensively';
  }
  // Add dance venue based on switch
  let venue = '';
  switch (true) {
  case true:
    venue = 'in the grand ballroom';
    break;
  default:
    venue = 'under the stars';
    break;
  }
  const dancers = Math.floor(Math.random() * 4) + 1;
  let partnership = '';
  switch (dancers) {
  case 1:
    partnership = 'solo';
    break;
  case 2:
    partnership = 'as a couple';
    break;
  default:
    partnership = 'in a group';
    break;
  }
  let finalPerformance = '';
  try {
    finalPerformance = 'The ';
    finalPerformance += danceStyle
    finalPerformance += ' waltz unfolds ';
    finalPerformance += mood + ' ';
    finalPerformance += venue + ' ';
    finalPerformance += partnership + ' ';
  } catch (err) {
    console.error(err);
    finalPerformance = 'The music plays on';
  } finally {
    console.log('The dance concludes');
  }
  // Create a crescendo effect
  let intensity = '';
  let counter = 0;
  while (counter < 5) {
    intensity += '♪';
    counter++;
  }
  return [finalPerformance, intensity, ['(', danceSteps.join(' → '), ')'].join('')].join(' ');
};
```

#### 🔴 Fail
```js
/* eslint empty-newlines/program: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();
  const danceSteps = [];
  
  tune.toggle();
  
  // Fill the dance steps array using the for loop
  for (let i = 0; i < 10; i++) {
    danceSteps.push(tune.getDanceMove(i));
  }

  function testFunction() {

    return Math.random() > 0.5 ? 'graceful' : 'elegant';
  }
  
  const danceStyle = testFunction();

  // Add dance mood based on conditions
  let mood = '';
  if (tune.play) {

    mood = 'joyfully';
  } else if (testFunction() && tune.play) {

    mood = 'enthusiastically';
  }
  if (!tune.play) {
    mood = 'pensively';
  }

  // Add dance venue based on switch
  let venue = '';
  switch (true) {
  case true:
    venue = 'in the grand ballroom';

    break;
  default:
    venue = 'under the stars';
    break;
  }

  const dancers = Math.floor(Math.random() * 4) + 1;
  let partnership = '';
  switch (dancers) {
  case 1:
    partnership = 'solo';
    break;

  case 2:
    partnership = 'as a couple';
    break;

  default:

    partnership = 'in a group';

    break;
  }


  let finalPerformance = '';
  try {
    finalPerformance = 'The ';
    finalPerformance += danceStyle
    finalPerformance += ' waltz unfolds ';
    finalPerformance += mood + ' ';
    finalPerformance += venue + ' ';


    finalPerformance += partnership + ' ';
  } catch (err) {
    console.error(err);
    finalPerformance = 'The music plays on';
  } finally {
    console.log('The dance concludes');
  }


  // Create a crescendo effect
  let intensity = '';
  let counter = 0;
  while (counter < 5) {
    intensity += '♪';
    counter++;
  }


  return [finalPerformance, intensity, ['(', danceSteps.join(' → '), ')'].join('')].join(' ');
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Program interface
**Signature:**

```typescript
export interface Program extends NodeOrTokenData 
```
**Extends:** NodeOrTokenData

**Properties:**

| Property   | Modifiers | Type                   | Description |
| ---------- | --------- | ---------------------- | ----------- |
| body       |           | ProgramStatement       |             |
| comments   |           | Comment \| `undefined`   |             |
| sourceType |           | `module` \| `script`   |             |
| tokens     |           | Token \| `undefined`     |             |
| type       |           | AST_NODE_TYPES.Program |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-property.ts -->
## `property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Property`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Property
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Property type
**Signature:**

```typescript
export type Property = PropertyComputedName | PropertyNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-property-definition.ts -->
## `property-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `PropertyDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
PropertyDefinition
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** PropertyDefinition type
**Signature:**

```typescript
export type PropertyDefinition = PropertyDefinitionComputedName | PropertyDefinitionNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-rest-element.ts -->
## `rest-element`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `RestElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
RestElement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** RestElement interface
**Signature:**

```typescript
export interface RestElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| argument       |           | DestructuringPattern           |             |
| decorators     |           | Decorator                      |             |
| optional       |           | boolean                        |             |
| type           |           | AST_NODE_TYPES.RestElement     |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`  |             |
| value          |           | AssignmentPattern \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-return.ts -->
## `return`

> alias: [`/return-statement`](./docs/return-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ReturnStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ReturnStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({
    that: 'is',
    what: 'she',
    said: 'to me'
  })
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({

    that: 'is',

    what: 'she',

    said: 'to me'

  })
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ReturnStatement interface
**Signature:**

```typescript
export interface ReturnStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `null`             |             |
| type     |           | AST_NODE_TYPES.ReturnStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-return-statement.ts -->
## `return-statement`

> alias: [`/return`](./docs/return.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ReturnStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ReturnStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({
    that: 'is',
    what: 'she',
    said: 'to me'
  })
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/return-statement: ["warn", [{"max":0}]] */
const returnThatRoyalFern = () => {
  return ({

    that: 'is',

    what: 'she',

    said: 'to me'

  })
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ReturnStatement interface
**Signature:**

```typescript
export interface ReturnStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `null`             |             |
| type     |           | AST_NODE_TYPES.ReturnStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-sequence-expression.ts -->
## `sequence-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `SequenceExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SequenceExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SequenceExpression interface
**Signature:**

```typescript
export interface SequenceExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| expressions |           | Expression                        |             |
| type        |           | AST_NODE_TYPES.SequenceExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-spread-element.ts -->
## `spread-element`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `SpreadElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SpreadElement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SpreadElement interface
**Signature:**

```typescript
export interface SpreadElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| argument |           | Expression                   |             |
| type     |           | AST_NODE_TYPES.SpreadElement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-static-block.ts -->
## `static-block`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `StaticBlock`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
StaticBlock
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** StaticBlock interface
**Signature:**

```typescript
export interface StaticBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| body     |           | Statement                  |             |
| type     |           | AST_NODE_TYPES.StaticBlock |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-super.ts -->
## `super`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `Super`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Super
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Super interface
**Signature:**

```typescript
export interface Super extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                 | Description |
| -------- | --------- | -------------------- | ----------- |
| type     |           | AST_NODE_TYPES.Super |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-switch.ts -->
## `switch`

> alias: [`/switch-statement`](./docs/switch-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `SwitchStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SwitchStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:

      break;
    case 2:
      break;

    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:
      break;
    case 2:
      break;
    default:
      break;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:


      break;
    case 2:
      break;


    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:

      break;
    case 2:

      break;

    default:
      break;
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchStatement interface
**Signature:**

```typescript
export interface SwitchStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                           | Description |
| ------------ | --------- | ------------------------------ | ----------- |
| cases        |           | SwitchCase                     |             |
| discriminant |           | Expression                     |             |
| type         |           | AST_NODE_TYPES.SwitchStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-switch-case.ts -->
## `switch-case`

#### Description
This rule limits the number of consecutive empty lines allowed within a `SwitchCase`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SwitchCase
```

#### 🟢 Pass
```js
/* eslint empty-newlines/switch-case: ["warn", [{"max":0}]] */
function funkySwitch(value) {
  switch (value) {
    case 1:
      console.log('one');
      break;

    case 2:
      console.log('two');
      break;


    default:
      console.log('default');
  }
}

/* eslint empty-newlines/switch-case: ["warn", [{"max":1}]] */
function switchMeOff(value) {
  switch (value) {
    case 1:
      console.log('one');

      break;




    case 2:
      console.log('two');
      break;

    default:
      console.log('default');
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/switch-case: ["warn", [{"max":0}]] */
function funkySwitch(value) {
  switch (value) {
    case 1:

      console.log('one');
      break;

    case 2:
      console.log('two');


      break;


    default:
      console.log('default');
  }
}

/* eslint empty-newlines/switch-case: ["warn", [{"max":1}]] */
function switchMeOff(value) {
  switch (value) {
    case 1:
      console.log('one');



      break;




    case 2:
      console.log('two');
      break;

    default:
      console.log('default');
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchCase interface
**Signature:**

```typescript
export interface SwitchCase extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                      | Description |
| ---------- | --------- | ------------------------- | ----------- |
| consequent |           | Statement                 |             |
| test       |           | Expression \| `null`        |             |
| type       |           | AST_NODE_TYPES.SwitchCase |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-switch-statement.ts -->
## `switch-statement`

> alias: [`/switch`](./docs/switch.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `SwitchStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
SwitchStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:

      break;
    case 2:
      break;

    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:
      break;
    case 2:
      break;
    default:
      break;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/switch-statement: ["warn", [{"max":1}]] */
function theOldSwitcheroo() {
  switch (variable) {
    case 1:


      break;
    case 2:
      break;


    default:
      break;
  }
}

/* eslint empty-newlines/switch-statement: ["warn", [{"max":0}]] */
function switchinAndSaddleStitch() {
  switch (variable) {
    case 1:

      break;
    case 2:

      break;

    default:
      break;
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** SwitchStatement interface
**Signature:**

```typescript
export interface SwitchStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                           | Description |
| ------------ | --------- | ------------------------------ | ----------- |
| cases        |           | SwitchCase                     |             |
| discriminant |           | Expression                     |             |
| type         |           | AST_NODE_TYPES.SwitchStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-tagged-template-expression.ts -->
## `tagged-template-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TaggedTemplateExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TaggedTemplateExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TaggedTemplateExpression interface
**Signature:**

```typescript
export interface TaggedTemplateExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| quasi         |           | TemplateLiteral                           |             |
| tag           |           | Expression                                |             |
| type          |           | AST_NODE_TYPES.TaggedTemplateExpression   |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-template-element.ts -->
## `template-element`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TemplateElement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TemplateElement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TemplateElement interface
**Signature:**

```typescript
export interface TemplateElement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| tail     |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TemplateElement   |             |
| value    |           | { cooked: string; raw: string; } |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-template-literal.ts -->
## `template-literal`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TemplateLiteral`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TemplateLiteral
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TemplateLiteral interface
**Signature:**

```typescript
export interface TemplateLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                           | Description |
| ----------- | --------- | ------------------------------ | ----------- |
| expressions |           | Expression                     |             |
| quasis      |           | TemplateElement                |             |
| type        |           | AST_NODE_TYPES.TemplateLiteral |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ternary.ts -->
## `ternary`

> alias: [`/conditional-expression`](./docs/conditional-expression.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `ConditionalExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ConditionalExpression
```

#### 🟢 Pass
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?

    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition
    ? righteousValue1
    : dynomiteValue2;
  return jamminResult;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/conditional-expression: ["warn", [{"max":1}]] */
function conditionalFunk() {
  const groovyResult = flyCondition ?



    funkyValue1 : radValue2;


  return groovyResult;
}

/* eslint empty-newlines/conditional-expression: ["warn", [{"max":0}]] */
function righteousConditional() {
  const jamminResult = smoothCondition


    ? righteousValue1



    : dynomiteValue2;
  return jamminResult;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ConditionalExpression interface
**Signature:**

```typescript
export interface ConditionalExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                 | Description |
| ---------- | --------- | ------------------------------------ | ----------- |
| alternate  |           | Expression                           |             |
| consequent |           | Expression                           |             |
| test       |           | Expression                           |             |
| type       |           | AST_NODE_TYPES.ConditionalExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-this-expression.ts -->
## `this-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ThisExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ThisExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ThisExpression interface
**Signature:**

```typescript
export interface ThisExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.ThisExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-throw-statement.ts -->
## `throw-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `ThrowStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
ThrowStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** ThrowStatement interface
**Signature:**

```typescript
export interface ThrowStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| argument |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.ThrowStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-try.ts -->
## `try`

> alias: [`/try-statement`](./docs/try-statement.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TryStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TryStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;

    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;
    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;


    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;


    return a;

  } catch (error) {

    console.error("Error:", error);
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TryStatement interface
**Signature:**

```typescript
export interface TryStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                        | Description |
| --------- | --------- | --------------------------- | ----------- |
| block     |           | BlockStatement              |             |
| finalizer |           | BlockStatement \| `null`      |             |
| handler   |           | CatchClause \| `null`         |             |
| type      |           | AST_NODE_TYPES.TryStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-try-statement.ts -->
## `try-statement`

> alias: [`/try`](./docs/try.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TryStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TryStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;

    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;
    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/try-statement: ["warn", [{"max":1}]] */
function tryHarder() {
  try {
    const a = 1;


    return a;
  } catch (error) {
    console.error("Error:", error);
  }
}

/* eslint empty-newlines/try-statement: ["warn", [{"max":0}]] */
function catchMeIfYouCan() {
  try {
    const a = 1;


    return a;

  } catch (error) {

    console.error("Error:", error);
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TryStatement interface
**Signature:**

```typescript
export interface TryStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property  | Modifiers | Type                        | Description |
| --------- | --------- | --------------------------- | ----------- |
| block     |           | BlockStatement              |             |
| finalizer |           | BlockStatement \| `null`      |             |
| handler   |           | CatchClause \| `null`         |             |
| type      |           | AST_NODE_TYPES.TryStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-abstract-accessor-property.ts -->
## `ts-abstract-accessor-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAbstractAccessorProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAbstractAccessorProperty
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractAccessorProperty type
**Signature:**

```typescript
export type TSAbstractAccessorProperty = TSAbstractAccessorPropertyComputedName | TSAbstractAccessorPropertyNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-abstract-keyword.ts -->
## `ts-abstract-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAbstractKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAbstractKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractKeyword interface
**Signature:**

```typescript
export interface TSAbstractKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAbstractKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-abstract-method-definition.ts -->
## `ts-abstract-method-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAbstractMethodDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAbstractMethodDefinition
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractMethodDefinition type
**Signature:**

```typescript
export type TSAbstractMethodDefinition = TSAbstractMethodDefinitionComputedName | TSAbstractMethodDefinitionNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-abstract-property-definition.ts -->
## `ts-abstract-property-definition`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAbstractPropertyDefinition`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAbstractPropertyDefinition
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractPropertyDefinition type
**Signature:**

```typescript
export type TSAbstractPropertyDefinition = TSAbstractPropertyDefinitionComputedName | TSAbstractPropertyDefinitionNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-any-keyword.ts -->
## `ts-any-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAnyKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAnyKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAnyKeyword interface
**Signature:**

```typescript
export interface TSAnyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAnyKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-array-type.ts -->
## `ts-array-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSArrayType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSArrayType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSArrayType interface
**Signature:**

```typescript
export interface TSArrayType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                       | Description |
| ----------- | --------- | -------------------------- | ----------- |
| elementType |           | TypeNode                   |             |
| type        |           | AST_NODE_TYPES.TSArrayType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-as-expression.ts -->
## `ts-as-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAsExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAsExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAsExpression interface
**Signature:**

```typescript
export interface TSAsExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| expression     |           | Expression                    |             |
| type           |           | AST_NODE_TYPES.TSAsExpression |             |
| typeAnnotation |           | TypeNode                      |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-async-keyword.ts -->
## `ts-async-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSAsyncKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSAsyncKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAsyncKeyword interface
**Signature:**

```typescript
export interface TSAsyncKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSAsyncKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-big-int-keyword.ts -->
## `ts-big-int-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSBigIntKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSBigIntKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSBigIntKeyword interface
**Signature:**

```typescript
export interface TSBigIntKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSBigIntKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-boolean-keyword.ts -->
## `ts-boolean-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSBooleanKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSBooleanKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSBooleanKeyword interface
**Signature:**

```typescript
export interface TSBooleanKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSBooleanKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-call-signature-declaration.ts -->
## `ts-call-signature-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSCallSignatureDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSCallSignatureDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSCallSignatureDeclaration interface
**Signature:**

```typescript
export interface TSCallSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSCallSignatureDeclaration |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-class-implements.ts -->
## `ts-class-implements`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSClassImplements`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSClassImplements
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSClassImplements interface
**Signature:**

```typescript
export interface TSClassImplements extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSClassImplements |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-conditional-type.ts -->
## `ts-conditional-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConditionalType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConditionalType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConditionalType interface
**Signature:**

```typescript
export interface TSConditionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                             | Description |
| ----------- | --------- | -------------------------------- | ----------- |
| checkType   |           | TypeNode                         |             |
| extendsType |           | TypeNode                         |             |
| falseType   |           | TypeNode                         |             |
| trueType    |           | TypeNode                         |             |
| type        |           | AST_NODE_TYPES.TSConditionalType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-construct-signature-declaration.ts -->
## `ts-construct-signature-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConstructSignatureDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConstructSignatureDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConstructSignatureDeclaration interface
**Signature:**

```typescript
export interface TSConstructSignatureDeclaration extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                                           | Description |
| -------- | --------- | ---------------------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSConstructSignatureDeclaration |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-constructor-type.ts -->
## `ts-constructor-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSConstructorType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSConstructorType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSConstructorType interface
**Signature:**

```typescript
export interface TSConstructorType extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| abstract |           | boolean                          |             |
| type     |           | AST_NODE_TYPES.TSConstructorType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-declare-function.ts -->
## `ts-declare-function`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSDeclareFunction`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSDeclareFunction
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSDeclareFunction type
**Signature:**

```typescript
export type TSDeclareFunction = TSDeclareFunctionNoDeclare | TSDeclareFunctionWithDeclare;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-declare-keyword.ts -->
## `ts-declare-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSDeclareKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSDeclareKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSDeclareKeyword interface
**Signature:**

```typescript
export interface TSDeclareKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSDeclareKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-empty-body-function-expression.ts -->
## `ts-empty-body-function-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEmptyBodyFunctionExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEmptyBodyFunctionExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEmptyBodyFunctionExpression interface
**Signature:**

```typescript
export interface TSEmptyBodyFunctionExpression extends FunctionBase 
```
**Extends:** FunctionBase

**Properties:**

| Property | Modifiers | Type                                         | Description |
| -------- | --------- | -------------------------------------------- | ----------- |
| body     |           | `null`                                         |             |
| id       |           | `null`                                         |             |
| type     |           | AST_NODE_TYPES.TSEmptyBodyFunctionExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-enum-body.ts -->
## `ts-enum-body`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumBody
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumBody interface
**Signature:**

```typescript
export interface TSEnumBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| members  |           | TSEnumMember              |             |
| type     |           | AST_NODE_TYPES.TSEnumBody |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-enum-declaration.ts -->
## `ts-enum-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumDeclaration interface
**Signature:**

```typescript
export interface TSEnumDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description                          |
| -------- | --------- | -------------------------------- | ------------------------------------ |
| body     |           | TSEnumBody                       | The body of the enum.                |
| const    |           | boolean                          | Whether this is a `const` enum.    |
| declare  |           | boolean                          | Whether this is a `declare`d enum. |
| id       |           | Identifier                       | The enum name.                       |
| members  |           | TSEnumMember                     | The enum members.                    |
| type     |           | AST_NODE_TYPES.TSEnumDeclaration |                                      |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-enum-member.ts -->
## `ts-enum-member`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSEnumMember`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSEnumMember
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSEnumMember type
**Signature:**

```typescript
export type TSEnumMember = TSEnumMemberComputedName | TSEnumMemberNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-export-assignment.ts -->
## `ts-export-assignment`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExportAssignment`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExportAssignment
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExportAssignment interface
**Signature:**

```typescript
export interface TSExportAssignment extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                              | Description |
| ---------- | --------- | --------------------------------- | ----------- |
| expression |           | Expression                        |             |
| type       |           | AST_NODE_TYPES.TSExportAssignment |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-export-keyword.ts -->
## `ts-export-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExportKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExportKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExportKeyword interface
**Signature:**

```typescript
export interface TSExportKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSExportKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-external-module-reference.ts -->
## `ts-external-module-reference`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSExternalModuleReference`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSExternalModuleReference
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSExternalModuleReference interface
**Signature:**

```typescript
export interface TSExternalModuleReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                                     | Description |
| ---------- | --------- | ---------------------------------------- | ----------- |
| expression |           | StringLiteral                            |             |
| type       |           | AST_NODE_TYPES.TSExternalModuleReference |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-function-type.ts -->
## `ts-function-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSFunctionType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSFunctionType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSFunctionType interface
**Signature:**

```typescript
export interface TSFunctionType extends TSFunctionSignatureBase 
```
**Extends:** TSFunctionSignatureBase

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSFunctionType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-import-equals-declaration.ts -->
## `ts-import-equals-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSImportEqualsDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSImportEqualsDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSImportEqualsDeclaration type
**Signature:**

```typescript
export type TSImportEqualsDeclaration = TSImportEqualsNamespaceDeclaration | TSImportEqualsRequireDeclaration;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-import-type.ts -->
## `ts-import-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSImportType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSImportType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSImportType interface
**Signature:**

```typescript
export interface TSImportType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                 | Description |
| ------------- | --------- | ------------------------------------ | ----------- |
| argument      |           | TypeNode                             |             |
| qualifier     |           | EntityName \| `null`                   |             |
| type          |           | AST_NODE_TYPES.TSImportType          |             |
| typeArguments |           | TSTypeParameterInstantiation \| `null` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-index-signature.ts -->
## `ts-index-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIndexSignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIndexSignature
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIndexSignature interface
**Signature:**

```typescript
export interface TSIndexSignature extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| accessibility  |           | Accessibility \| `undefined`      |             |
| parameters     |           | Parameter                       |             |
| readonly       |           | boolean                         |             |
| static         |           | boolean                         |             |
| type           |           | AST_NODE_TYPES.TSIndexSignature |             |
| typeAnnotation |           | TSTypeAnnotation \| `undefined`   |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-indexed-access-type.ts -->
## `ts-indexed-access-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIndexedAccessType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIndexedAccessType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIndexedAccessType interface
**Signature:**

```typescript
export interface TSIndexedAccessType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| indexType  |           | TypeNode                           |             |
| objectType |           | TypeNode                           |             |
| type       |           | AST_NODE_TYPES.TSIndexedAccessType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-infer-type.ts -->
## `ts-infer-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInferType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInferType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInferType interface
**Signature:**

```typescript
export interface TSInferType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                       | Description |
| ------------- | --------- | -------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSInferType |             |
| typeParameter |           | TSTypeParameter            |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-instantiation-expression.ts -->
## `ts-instantiation-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInstantiationExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInstantiationExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInstantiationExpression interface
**Signature:**

```typescript
export interface TSInstantiationExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                     | Description |
| ------------- | --------- | ---------------------------------------- | ----------- |
| expression    |           | Expression                               |             |
| type          |           | AST_NODE_TYPES.TSInstantiationExpression |             |
| typeArguments |           | TSTypeParameterInstantiation             |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ts-interface.ts -->
## `ts-interface`

> alias: [`/ts-interface-declaration`](./docs/ts-interface-declaration.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;
  captain: string;
  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;

  captain: string;

  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceDeclaration interface
**Signature:**

```typescript
export interface TSInterfaceDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                          |
| -------------- | --------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| body           |           | TSInterfaceBody                         | The body of the interface                                                                                            |
| declare        |           | boolean                                 | Whether the interface was `declare`d                                                                               |
| extends        |           | TSInterfaceHeritage                     | The types this interface `extends`                                                                                 |
| id             |           | Identifier                              | The name of this interface                                                                                           |
| type           |           | AST_NODE_TYPES.TSInterfaceDeclaration   |                                                                                                                      |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the interface. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-interface-body.ts -->
## `ts-interface-body`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceBody`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceBody
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceBody interface
**Signature:**

```typescript
export interface TSInterfaceBody extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| body     |           | TypeElement                    |             |
| type     |           | AST_NODE_TYPES.TSInterfaceBody |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ts-interface-declaration.ts -->
## `ts-interface-declaration`

> alias: [`/ts-interface`](./docs/ts-interface.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;
  captain: string;
  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-interface-declaration: ["warn", [{"max":0}]] */
interface PirateShip {
  shipName: string;

  captain: string;

  crewSize: number;
  treasureChest: string[];
  cannons: number;
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceDeclaration interface
**Signature:**

```typescript
export interface TSInterfaceDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                          |
| -------------- | --------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| body           |           | TSInterfaceBody                         | The body of the interface                                                                                            |
| declare        |           | boolean                                 | Whether the interface was `declare`d                                                                               |
| extends        |           | TSInterfaceHeritage                     | The types this interface `extends`                                                                                 |
| id             |           | Identifier                              | The name of this interface                                                                                           |
| type           |           | AST_NODE_TYPES.TSInterfaceDeclaration   |                                                                                                                      |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the interface. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-interface-heritage.ts -->
## `ts-interface-heritage`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSInterfaceHeritage`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSInterfaceHeritage
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSInterfaceHeritage interface
**Signature:**

```typescript
export interface TSInterfaceHeritage extends TSHeritageBase 
```
**Extends:** TSHeritageBase

**Properties:**

| Property | Modifiers | Type                               | Description |
| -------- | --------- | ---------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSInterfaceHeritage |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-intersection-type.ts -->
## `ts-intersection-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIntersectionType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIntersectionType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIntersectionType interface
**Signature:**

```typescript
export interface TSIntersectionType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSIntersectionType |             |
| types    |           | TypeNode                          |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-intrinsic-keyword.ts -->
## `ts-intrinsic-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSIntrinsicKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSIntrinsicKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSIntrinsicKeyword interface
**Signature:**

```typescript
export interface TSIntrinsicKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSIntrinsicKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-literal-type.ts -->
## `ts-literal-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSLiteralType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSLiteralType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSLiteralType interface
**Signature:**

```typescript
export interface TSLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description      |
| -------- | --------- | ------------------------------------ | ---------------- |
| literal  |           | LiteralExpression \| UnaryExpression | UpdateExpression |
| type     |           | AST_NODE_TYPES.TSLiteralType         |                  |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-mapped-type.ts -->
## `ts-mapped-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSMappedType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSMappedType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSMappedType interface
**Signature:**

```typescript
export interface TSMappedType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                        | Description |           |
| -------------- | --------- | --------------------------- | ----------- | --------- |
| constraint     |           | TypeNode                    |             |           |
| key            |           | Identifier                  |             |           |
| nameType       |           | TypeNode \| `null`            |             |           |
| optional       |           | boolean \| `+`              | `-`         | `undefined` |
| readonly       |           | boolean \| `+`              | `-`         | `undefined` |
| type           |           | AST_NODE_TYPES.TSMappedType |             |           |
| typeAnnotation |           | TypeNode \| `undefined`       |             |           |
| typeParameter  |           | TSTypeParameter             |             |           |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-method-signature.ts -->
## `ts-method-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSMethodSignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSMethodSignature
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSMethodSignature type
**Signature:**

```typescript
export type TSMethodSignature = TSMethodSignatureComputedName | TSMethodSignatureNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-module-block.ts -->
## `ts-module-block`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSModuleBlock`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSModuleBlock
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSModuleBlock interface
**Signature:**

```typescript
export interface TSModuleBlock extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | ProgramStatement             |             |
| type     |           | AST_NODE_TYPES.TSModuleBlock |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-module-declaration.ts -->
## `ts-module-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSModuleDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSModuleDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSModuleDeclaration type
**Signature:**

```typescript
export type TSModuleDeclaration = TSModuleDeclarationGlobal | TSModuleDeclarationModule | TSModuleDeclarationNamespace;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-named-tuple-member.ts -->
## `ts-named-tuple-member`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNamedTupleMember`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNamedTupleMember
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNamedTupleMember interface
**Signature:**

```typescript
export interface TSNamedTupleMember extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property    | Modifiers | Type                              | Description |
| ----------- | --------- | --------------------------------- | ----------- |
| elementType |           | TypeNode                          |             |
| label       |           | Identifier                        |             |
| optional    |           | boolean                           |             |
| type        |           | AST_NODE_TYPES.TSNamedTupleMember |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-namespace-export-declaration.ts -->
## `ts-namespace-export-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNamespaceExportDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNamespaceExportDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNamespaceExportDeclaration interface
For the following declaration:

```
export as namespace X;
```

**Signature:**

```typescript
export interface TSNamespaceExportDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                        | Description                                                  |
| -------- | --------- | ------------------------------------------- | ------------------------------------------------------------ |
| id       |           | Identifier                                  | The name of the global variable that's exported as namespace |
| type     |           | AST_NODE_TYPES.TSNamespaceExportDeclaration |                                                              |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-never-keyword.ts -->
## `ts-never-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNeverKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNeverKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNeverKeyword interface
**Signature:**

```typescript
export interface TSNeverKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSNeverKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-non-null-expression.ts -->
## `ts-non-null-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNonNullExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNonNullExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNonNullExpression interface
**Signature:**

```typescript
export interface TSNonNullExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                               | Description |
| ---------- | --------- | ---------------------------------- | ----------- |
| expression |           | Expression                         |             |
| type       |           | AST_NODE_TYPES.TSNonNullExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-null-keyword.ts -->
## `ts-null-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNullKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNullKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNullKeyword interface
**Signature:**

```typescript
export interface TSNullKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSNullKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-number-keyword.ts -->
## `ts-number-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSNumberKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSNumberKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSNumberKeyword interface
**Signature:**

```typescript
export interface TSNumberKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSNumberKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-object-keyword.ts -->
## `ts-object-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSObjectKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSObjectKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSObjectKeyword interface
**Signature:**

```typescript
export interface TSObjectKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSObjectKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-optional-type.ts -->
## `ts-optional-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSOptionalType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSOptionalType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSOptionalType interface
**Signature:**

```typescript
export interface TSOptionalType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSOptionalType |             |
| typeAnnotation |           | TypeNode                      |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-parameter-property.ts -->
## `ts-parameter-property`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSParameterProperty`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSParameterProperty
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSParameterProperty interface
**Signature:**

```typescript
export interface TSParameterProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                               | Description |
| ------------- | --------- | ---------------------------------- | ----------- |
| accessibility |           | Accessibility \| `undefined`         |             |
| decorators    |           | Decorator                          |             |
| override      |           | boolean                            |             |
| parameter     |           | AssignmentPattern \| BindingName   | RestElement |
| readonly      |           | boolean                            |             |
| static        |           | boolean                            |             |
| type          |           | AST_NODE_TYPES.TSParameterProperty |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-private-keyword.ts -->
## `ts-private-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSPrivateKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSPrivateKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPrivateKeyword interface
**Signature:**

```typescript
export interface TSPrivateKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSPrivateKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-property-signature.ts -->
## `ts-property-signature`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSPropertySignature`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSPropertySignature
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPropertySignature type
**Signature:**

```typescript
export type TSPropertySignature = TSPropertySignatureComputedName | TSPropertySignatureNonComputedName;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-protected-keyword.ts -->
## `ts-protected-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSProtectedKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSProtectedKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSProtectedKeyword interface
**Signature:**

```typescript
export interface TSProtectedKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSProtectedKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-public-keyword.ts -->
## `ts-public-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSPublicKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSPublicKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSPublicKeyword interface
**Signature:**

```typescript
export interface TSPublicKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSPublicKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-qualified-name.ts -->
## `ts-qualified-name`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSQualifiedName`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSQualifiedName
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSQualifiedName interface
**Signature:**

```typescript
export interface TSQualifiedName extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| left     |           | EntityName                     |             |
| right    |           | Identifier                     |             |
| type     |           | AST_NODE_TYPES.TSQualifiedName |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-readonly-keyword.ts -->
## `ts-readonly-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSReadonlyKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSReadonlyKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSReadonlyKeyword interface
**Signature:**

```typescript
export interface TSReadonlyKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                             | Description |
| -------- | --------- | -------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSReadonlyKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-rest-type.ts -->
## `ts-rest-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSRestType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSRestType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSRestType interface
**Signature:**

```typescript
export interface TSRestType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                      | Description |
| -------------- | --------- | ------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSRestType |             |
| typeAnnotation |           | TypeNode                  |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-satisfies-expression.ts -->
## `ts-satisfies-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSSatisfiesExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSSatisfiesExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSSatisfiesExpression interface
**Signature:**

```typescript
export interface TSSatisfiesExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                 | Description |
| -------------- | --------- | ------------------------------------ | ----------- |
| expression     |           | Expression                           |             |
| type           |           | AST_NODE_TYPES.TSSatisfiesExpression |             |
| typeAnnotation |           | TypeNode                             |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-static-keyword.ts -->
## `ts-static-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSStaticKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSStaticKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSStaticKeyword interface
**Signature:**

```typescript
export interface TSStaticKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSStaticKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-string-keyword.ts -->
## `ts-string-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSStringKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSStringKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSStringKeyword interface
**Signature:**

```typescript
export interface TSStringKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSStringKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-symbol-keyword.ts -->
## `ts-symbol-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSSymbolKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSSymbolKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSSymbolKeyword interface
**Signature:**

```typescript
export interface TSSymbolKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| type     |           | AST_NODE_TYPES.TSSymbolKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-template-literal-type.ts -->
## `ts-template-literal-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTemplateLiteralType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTemplateLiteralType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTemplateLiteralType interface
**Signature:**

```typescript
export interface TSTemplateLiteralType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                 | Description |
| -------- | --------- | ------------------------------------ | ----------- |
| quasis   |           | TemplateElement                      |             |
| type     |           | AST_NODE_TYPES.TSTemplateLiteralType |             |
| types    |           | TypeNode                             |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-this-type.ts -->
## `ts-this-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSThisType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSThisType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSThisType interface
**Signature:**

```typescript
export interface TSThisType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                      | Description |
| -------- | --------- | ------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSThisType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-tuple-type.ts -->
## `ts-tuple-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTupleType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTupleType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTupleType interface
**Signature:**

```typescript
export interface TSTupleType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property     | Modifiers | Type                       | Description |
| ------------ | --------- | -------------------------- | ----------- |
| elementTypes |           | TypeNode                   |             |
| type         |           | AST_NODE_TYPES.TSTupleType |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ts-type.ts -->
## `ts-type`

> alias: [`/ts-type-alias-declaration`](./docs/ts-type-alias-declaration.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAliasDeclaration`.Note, targets anything that starts with `type`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAliasDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;
  sex: string;
  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; } & { location: string; };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }

  & { location: string; };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAliasDeclaration interface
**Signature:**

```typescript
export interface TSTypeAliasDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                     |
| -------------- | --------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| declare        |           | boolean                                 | Whether the type was `declare`d.                                                                              |
| id             |           | Identifier                              | The name of the type.                                                                                           |
| type           |           | AST_NODE_TYPES.TSTypeAliasDeclaration   |                                                                                                                 |
| typeAnnotation |           | TypeNode                                | The "value" (type) of the declaration                                                                           |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the type. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ts-type-alias-declaration.ts -->
## `ts-type-alias-declaration`

> alias: [`/ts-type`](./docs/ts-type.md)

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAliasDeclaration`.Note, targets anything that starts with `type`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAliasDeclaration
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;
  sex: string;
  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; } & { sex: string; } & { location: string; };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":0,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }
  & { location: string; };

/* eslint empty-newlines/ts-type-alias-declaration: ["warn", [{"max":-1,"inline":true}]] */
type YourType = {  age: number; }


  & { sex: string; }

  & { location: string; };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAliasDeclaration interface
**Signature:**

```typescript
export interface TSTypeAliasDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                                    | Description                                                                                                     |
| -------------- | --------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| declare        |           | boolean                                 | Whether the type was `declare`d.                                                                              |
| id             |           | Identifier                              | The name of the type.                                                                                           |
| type           |           | AST_NODE_TYPES.TSTypeAliasDeclaration   |                                                                                                                 |
| typeAnnotation |           | TypeNode                                | The "value" (type) of the declaration                                                                           |
| typeParameters |           | TSTypeParameterDeclaration \| `undefined` | The generic type parameters declared for the type. Empty declaration (`<>`) is different from no declaration. |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-annotation.ts -->
## `ts-type-annotation`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAnnotation`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAnnotation
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAnnotation interface
**Signature:**

```typescript
export interface TSTypeAnnotation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                            | Description |
| -------------- | --------- | ------------------------------- | ----------- |
| type           |           | AST_NODE_TYPES.TSTypeAnnotation |             |
| typeAnnotation |           | TypeNode                        |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-assertion.ts -->
## `ts-type-assertion`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeAssertion`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeAssertion
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeAssertion interface
**Signature:**

```typescript
export interface TSTypeAssertion extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| expression     |           | Expression                     |             |
| type           |           | AST_NODE_TYPES.TSTypeAssertion |             |
| typeAnnotation |           | TypeNode                       |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-ts-type-literal.ts -->
## `ts-type-literal`

#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeLiteral`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeLiteral
```

#### 🟢 Pass
```js
/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;
  sex: string;
  location: string;
};

/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0,"inline":true}]] */
type YourType = { age: number; }

  & { sex: string; }

  & { location: string; };
```

#### 🔴 Fail
```js
/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0}]] */
type GetYourType = {
  age: number;

  sex: string;

  location: string;
};

/* eslint empty-newlines/ts-type-literal: ["warn", [{"max":0,"inline":true}]] */
type YourType = {

  age: number;

  }

  & { sex: string; }

  & { location: string; };
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeLiteral interface
**Signature:**

```typescript
export interface TSTypeLiteral extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| members  |           | TypeElement                  |             |
| type     |           | AST_NODE_TYPES.TSTypeLiteral |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-operator.ts -->
## `ts-type-operator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeOperator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeOperator
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeOperator interface
**Signature:**

```typescript
export interface TSTypeOperator extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                          | Description |
| -------------- | --------- | ----------------------------- | ----------- |
| operator       |           | `keyof` \| `readonly`         | `unique`    |
| type           |           | AST_NODE_TYPES.TSTypeOperator |             |
| typeAnnotation |           | TypeNode \| `undefined`         |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter.ts -->
## `ts-type-parameter`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameter`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameter
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameter interface
**Signature:**

```typescript
export interface TSTypeParameter extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property   | Modifiers | Type                           | Description |
| ---------- | --------- | ------------------------------ | ----------- |
| const      |           | boolean                        |             |
| constraint |           | TypeNode \| `undefined`          |             |
| default    |           | TypeNode \| `undefined`          |             |
| in         |           | boolean                        |             |
| name       |           | Identifier                     |             |
| out        |           | boolean                        |             |
| type       |           | AST_NODE_TYPES.TSTypeParameter |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter-declaration.ts -->
## `ts-type-parameter-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameterDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameterDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameterDeclaration interface
**Signature:**

```typescript
export interface TSTypeParameterDeclaration extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                      | Description |
| -------- | --------- | ----------------------------------------- | ----------- |
| params   |           | TSTypeParameter                           |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterDeclaration |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-parameter-instantiation.ts -->
## `ts-type-parameter-instantiation`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeParameterInstantiation`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeParameterInstantiation
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeParameterInstantiation interface
**Signature:**

```typescript
export interface TSTypeParameterInstantiation extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                                        | Description |
| -------- | --------- | ------------------------------------------- | ----------- |
| params   |           | TypeNode                                    |             |
| type     |           | AST_NODE_TYPES.TSTypeParameterInstantiation |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-predicate.ts -->
## `ts-type-predicate`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypePredicate`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypePredicate
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypePredicate interface
**Signature:**

```typescript
export interface TSTypePredicate extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property       | Modifiers | Type                           | Description |
| -------------- | --------- | ------------------------------ | ----------- |
| asserts        |           | boolean                        |             |
| parameterName  |           | Identifier \| TSThisType       |             |
| type           |           | AST_NODE_TYPES.TSTypePredicate |             |
| typeAnnotation |           | TSTypeAnnotation \| `null`       |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-query.ts -->
## `ts-type-query`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeQuery`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeQuery
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeQuery interface
**Signature:**

```typescript
export interface TSTypeQuery extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| exprName      |           | EntityName \| TSImportType                |             |
| type          |           | AST_NODE_TYPES.TSTypeQuery                |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-type-reference.ts -->
## `ts-type-reference`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSTypeReference`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSTypeReference
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSTypeReference interface
**Signature:**

```typescript
export interface TSTypeReference extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                                      | Description |
| ------------- | --------- | ----------------------------------------- | ----------- |
| type          |           | AST_NODE_TYPES.TSTypeReference            |             |
| typeArguments |           | TSTypeParameterInstantiation \| `undefined` |             |
| typeName      |           | EntityName                                |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-undefined-keyword.ts -->
## `ts-undefined-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSUndefinedKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSUndefinedKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUndefinedKeyword interface
**Signature:**

```typescript
export interface TSUndefinedKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                              | Description |
| -------- | --------- | --------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUndefinedKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-union-type.ts -->
## `ts-union-type`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSUnionType`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSUnionType
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUnionType interface
**Signature:**

```typescript
export interface TSUnionType extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                       | Description |
| -------- | --------- | -------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnionType |             |
| types    |           | TypeNode                   |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-unknown-keyword.ts -->
## `ts-unknown-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSUnknownKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSUnknownKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSUnknownKeyword interface
**Signature:**

```typescript
export interface TSUnknownKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSUnknownKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-ts-void-keyword.ts -->
## `ts-void-keyword`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `TSVoidKeyword`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
TSVoidKeyword
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** TSVoidKeyword interface
**Signature:**

```typescript
export interface TSVoidKeyword extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| type     |           | AST_NODE_TYPES.TSVoidKeyword |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-unary-expression.ts -->
## `unary-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `UnaryExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
UnaryExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** UnaryExpression interface
**Signature:**

```typescript
export interface UnaryExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                           | Description |     |          |          |        |
| -------- | --------- | ------------------------------ | ----------- | --- | -------- | -------- | ------ |
| operator |           | `!` \| `+`                     | `\~`        | `-` | `delete` | `typeof` | `void` |
| type     |           | AST_NODE_TYPES.UnaryExpression |             |     |          |          |        |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-update-expression.ts -->
## `update-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within an `UpdateExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
UpdateExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** UpdateExpression interface
**Signature:**

```typescript
export interface UpdateExpression extends UnaryExpressionBase 
```
**Extends:** UnaryExpressionBase

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| operator |           | `++` \| `--`                    |             |
| type     |           | AST_NODE_TYPES.UpdateExpression |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-variable-declaration.ts -->
## `variable-declaration`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `VariableDeclaration`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
VariableDeclaration
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** VariableDeclaration type
**Signature:**

```typescript
export type VariableDeclaration = LetOrConstOrVarDeclaration | UsingDeclaration;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-variable-declarator.ts -->
## `variable-declarator`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `VariableDeclarator`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
VariableDeclarator
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** VariableDeclarator type
**Signature:**

```typescript
export type VariableDeclarator = LetOrConstOrVarDeclarator | UsingDeclarator;
```

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-while.ts -->
## `while`

#### Description
This rule limits the number of consecutive empty lines allowed within `DoWhileStatement` and `WhileStatement`.Note, convenience/rule - targets[`do-while-statement`](./rule-do-while-statement.ts) and [`while-statement`](./rule-while-statement.ts).

> alts: [`/do-while-statement`](./docs/do-while-statement.md), [`/while-statement`](./docs/while-statement.md)

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
DoWhileStatement
WhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/while: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);

    i++;
  }


}

/* eslint empty-newlines/while: ["warn", [{"max":0}]] */
let doThe = 0;
do {
  console.log('dew: ' + i);
  i++;
} while (i < 5);

/* eslint empty-newlines/while: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    i++;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/while: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);


    i++;
  }


}

/* eslint empty-newlines/while: ["warn", [{"max":0}]] */
let doThe = 0;
do {

  console.log('dew: ' + i);

  i++;
} while (i < 5);

/* eslint empty-newlines/while: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    
    i++;
  }
}
```




### DoWhileStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** DoWhileStatement interface
**Signature:**

```typescript
export interface DoWhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                            | Description |
| -------- | --------- | ------------------------------- | ----------- |
| body     |           | Statement                       |             |
| test     |           | Expression                      |             |
| type     |           | AST_NODE_TYPES.DoWhileStatement |             |



###  WhileStatement - AST Spec Signature (typescript-eslint)
#

**Full Name:** WhileStatement interface
**Signature:**

```typescript
export interface WhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| test     |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.WhileStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/rule-while-statement.ts -->
## `while-statement`

#### Description
This rule limits the number of consecutive empty lines allowed within a `WhileStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
WhileStatement
```

#### 🟢 Pass
```js
/* eslint empty-newlines/while-statement: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);

    i++;
  }


}

/* eslint empty-newlines/while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    i++;
  }
}
```

#### 🔴 Fail
```js
/* eslint empty-newlines/while-statement: ["warn", [{"max":1}]] */
function bumpyLoop() {
  let i = 0;
  while (i < 5) {
    console.log(i);


    i++;
  }


}

/* eslint empty-newlines/while-statement: ["warn", [{"max":1,"whiteSpaceIsEmpty":true}]] */
function whitespaceWobble() {
  let i = 0;
  while (i < 5) {
    console.log(i);
    
    
    i++;
  }
}
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** WhileStatement interface
**Signature:**

```typescript
export interface WhileStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                          | Description |
| -------- | --------- | ----------------------------- | ----------- |
| body     |           | Statement                     |             |
| test     |           | Expression                    |             |
| type     |           | AST_NODE_TYPES.WhileStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-with-statement.ts -->
## `with-statement`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `WithStatement`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
WithStatement
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** WithStatement interface
**Signature:**

```typescript
export interface WithStatement extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                         | Description |
| -------- | --------- | ---------------------------- | ----------- |
| body     |           | Statement                    |             |
| object   |           | Expression                   |             |
| type     |           | AST_NODE_TYPES.WithStatement |             |

<br/><br/><br/>


<!-- AUTO GENERATED via src/untested/rule-yield-expression.ts -->
## `yield-expression`
> **⭕ UNTESTED**


#### Description
This rule limits the number of consecutive empty lines allowed within a `YieldExpression`.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
YieldExpression
```

#### 🟢 Pass
```js
// UNTESTED
```

#### 🔴 Fail
```js
// UNTESTED
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** YieldExpression interface
**Signature:**

```typescript
export interface YieldExpression extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                           | Description |
| -------- | --------- | ------------------------------ | ----------- |
| argument |           | Expression \| `undefined`        |             |
| delegate |           | boolean                        |             |
| type     |           | AST_NODE_TYPES.YieldExpression |             |

<br/><br/><br/>