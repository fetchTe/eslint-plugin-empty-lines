/**                                                                       @index
@NOTE: !!! AUTOMATICALLY GENERATED (make build-regen) !!!
@file: index.ts
@desc: the index; it's where it's at
***                                                                           */

/* eslint-disable @stylistic/indent */
import {
  META,
} from './_utils_';
/* AUTO_GEN:IMPORT:TESTED */
import ruleArrayExpression from './tested/rule-array-expression';
import ruleArrayPattern from './tested/rule-array-pattern';
import ruleArrowFunctionExpression from './tested/rule-arrow-function-expression';
import ruleBinary from './tested/rule-binary';
import ruleBinaryExpression from './tested/rule-binary-expression';
import ruleCallExpression from './tested/rule-call-expression';
import ruleClassBody from './tested/rule-class-body';
import ruleConditionalExpression from './tested/rule-conditional-expression';
import ruleDoWhileStatement from './tested/rule-do-while-statement';
import ruleExport from './tested/rule-export';
import ruleExportNamedDeclaration from './tested/rule-export-named-declaration';
import ruleFor from './tested/rule-for';
import ruleForInStatement from './tested/rule-for-in-statement';
import ruleForOfStatement from './tested/rule-for-of-statement';
import ruleForStatement from './tested/rule-for-statement';
import ruleFunction from './tested/rule-function';
import ruleFunctionDeclaration from './tested/rule-function-declaration';
import ruleFunctionExpression from './tested/rule-function-expression';
import ruleFunctionParameters from './tested/rule-function-parameters';
import ruleIfStatement from './tested/rule-if-statement';
import ruleImport from './tested/rule-import';
import ruleImportDeclaration from './tested/rule-import-declaration';
import ruleImportExpression from './tested/rule-import-expression';
import ruleJSX from './tested/rule-jsx';
import ruleJSXClosing from './tested/rule-jsx-closing';
import ruleJSXClosingElement from './tested/rule-jsx-closing-element';
import ruleJSXClosingFragment from './tested/rule-jsx-closing-fragment';
import ruleJSXElement from './tested/rule-jsx-element';
import ruleJSXEmptyExpression from './tested/rule-jsx-empty-expression';
import ruleJSXExpressionContainer from './tested/rule-jsx-expression-container';
import ruleJSXFragment from './tested/rule-jsx-fragment';
import ruleJSXOpening from './tested/rule-jsx-opening';
import ruleJSXOpeningElement from './tested/rule-jsx-opening-element';
import ruleJSXOpeningFragment from './tested/rule-jsx-opening-fragment';
import ruleJSXSpreadAttribute from './tested/rule-jsx-spread-attribute';
import ruleLogicalExpression from './tested/rule-logical-expression';
import ruleObjectExpression from './tested/rule-object-expression';
import ruleObjectPattern from './tested/rule-object-pattern';
import ruleProgram from './tested/rule-program';
import ruleReturnStatement from './tested/rule-return-statement';
import ruleSwitchCase from './tested/rule-switch-case';
import ruleSwitchStatement from './tested/rule-switch-statement';
import ruleTryStatement from './tested/rule-try-statement';
import ruleTSInterfaceDeclaration from './tested/rule-ts-interface-declaration';
import ruleTSTypeAliasDeclaration from './tested/rule-ts-type-alias-declaration';
import ruleTSTypeLiteral from './tested/rule-ts-type-literal';
import ruleWhile from './tested/rule-while';
import ruleWhileStatement from './tested/rule-while-statement';
/* AUTO_GEN:IMPORT:TESTED */

/* AUTO_GEN:IMPORT:UNTESTED */
import ruleAccessorProperty from './untested/rule-accessor-property';
import ruleAssignmentExpression from './untested/rule-assignment-expression';
import ruleAssignmentPattern from './untested/rule-assignment-pattern';
import ruleAwaitExpression from './untested/rule-await-expression';
import ruleBlockStatement from './untested/rule-block-statement';
import ruleBreakStatement from './untested/rule-break-statement';
import ruleCatchClause from './untested/rule-catch-clause';
import ruleChainExpression from './untested/rule-chain-expression';
import ruleClassDeclaration from './untested/rule-class-declaration';
import ruleClassExpression from './untested/rule-class-expression';
import ruleContinueStatement from './untested/rule-continue-statement';
import ruleDebuggerStatement from './untested/rule-debugger-statement';
import ruleDecorator from './untested/rule-decorator';
import ruleEmptyStatement from './untested/rule-empty-statement';
import ruleExportAllDeclaration from './untested/rule-export-all-declaration';
import ruleExportDefaultDeclaration from './untested/rule-export-default-declaration';
import ruleExportSpecifier from './untested/rule-export-specifier';
import ruleExpressionStatement from './untested/rule-expression-statement';
import ruleIdentifier from './untested/rule-identifier';
import ruleImportAttribute from './untested/rule-import-attribute';
import ruleImportDefaultSpecifier from './untested/rule-import-default-specifier';
import ruleImportNamespaceSpecifier from './untested/rule-import-namespace-specifier';
import ruleImportSpecifier from './untested/rule-import-specifier';
import ruleJSXAttribute from './untested/rule-jsx-attribute';
import ruleJSXIdentifier from './untested/rule-jsx-identifier';
import ruleJSXMemberExpression from './untested/rule-jsx-member-expression';
import ruleJSXNamespacedName from './untested/rule-jsx-namespaced-name';
import ruleJSXSpreadChild from './untested/rule-jsx-spread-child';
import ruleJSXText from './untested/rule-jsx-text';
import ruleLabeledStatement from './untested/rule-labeled-statement';
import ruleLiteral from './untested/rule-literal';
import ruleMemberExpression from './untested/rule-member-expression';
import ruleMetaProperty from './untested/rule-meta-property';
import ruleMethodDefinition from './untested/rule-method-definition';
import ruleNewExpression from './untested/rule-new-expression';
import rulePrivateIdentifier from './untested/rule-private-identifier';
import ruleProperty from './untested/rule-property';
import rulePropertyDefinition from './untested/rule-property-definition';
import ruleRestElement from './untested/rule-rest-element';
import ruleSequenceExpression from './untested/rule-sequence-expression';
import ruleSpreadElement from './untested/rule-spread-element';
import ruleStaticBlock from './untested/rule-static-block';
import ruleSuper from './untested/rule-super';
import ruleTaggedTemplateExpression from './untested/rule-tagged-template-expression';
import ruleTemplateElement from './untested/rule-template-element';
import ruleTemplateLiteral from './untested/rule-template-literal';
import ruleThisExpression from './untested/rule-this-expression';
import ruleThrowStatement from './untested/rule-throw-statement';
import ruleTSAbstractAccessorProperty from './untested/rule-ts-abstract-accessor-property';
import ruleTSAbstractKeyword from './untested/rule-ts-abstract-keyword';
import ruleTSAbstractMethodDefinition from './untested/rule-ts-abstract-method-definition';
import ruleTSAbstractPropertyDefinition from './untested/rule-ts-abstract-property-definition';
import ruleTSAnyKeyword from './untested/rule-ts-any-keyword';
import ruleTSArrayType from './untested/rule-ts-array-type';
import ruleTSAsExpression from './untested/rule-ts-as-expression';
import ruleTSAsyncKeyword from './untested/rule-ts-async-keyword';
import ruleTSBigIntKeyword from './untested/rule-ts-big-int-keyword';
import ruleTSBooleanKeyword from './untested/rule-ts-boolean-keyword';
import ruleTSCallSignatureDeclaration from './untested/rule-ts-call-signature-declaration';
import ruleTSClassImplements from './untested/rule-ts-class-implements';
import ruleTSConditionalType from './untested/rule-ts-conditional-type';
import ruleTSConstructSignatureDeclaration from './untested/rule-ts-construct-signature-declaration';
import ruleTSConstructorType from './untested/rule-ts-constructor-type';
import ruleTSDeclareFunction from './untested/rule-ts-declare-function';
import ruleTSDeclareKeyword from './untested/rule-ts-declare-keyword';
import ruleTSEmptyBodyFunctionExpression from './untested/rule-ts-empty-body-function-expression';
import ruleTSEnumBody from './untested/rule-ts-enum-body';
import ruleTSEnumDeclaration from './untested/rule-ts-enum-declaration';
import ruleTSEnumMember from './untested/rule-ts-enum-member';
import ruleTSExportAssignment from './untested/rule-ts-export-assignment';
import ruleTSExportKeyword from './untested/rule-ts-export-keyword';
import ruleTSExternalModuleReference from './untested/rule-ts-external-module-reference';
import ruleTSFunctionType from './untested/rule-ts-function-type';
import ruleTSImportEqualsDeclaration from './untested/rule-ts-import-equals-declaration';
import ruleTSImportType from './untested/rule-ts-import-type';
import ruleTSIndexSignature from './untested/rule-ts-index-signature';
import ruleTSIndexedAccessType from './untested/rule-ts-indexed-access-type';
import ruleTSInferType from './untested/rule-ts-infer-type';
import ruleTSInstantiationExpression from './untested/rule-ts-instantiation-expression';
import ruleTSInterfaceBody from './untested/rule-ts-interface-body';
import ruleTSInterfaceHeritage from './untested/rule-ts-interface-heritage';
import ruleTSIntersectionType from './untested/rule-ts-intersection-type';
import ruleTSIntrinsicKeyword from './untested/rule-ts-intrinsic-keyword';
import ruleTSLiteralType from './untested/rule-ts-literal-type';
import ruleTSMappedType from './untested/rule-ts-mapped-type';
import ruleTSMethodSignature from './untested/rule-ts-method-signature';
import ruleTSModuleBlock from './untested/rule-ts-module-block';
import ruleTSModuleDeclaration from './untested/rule-ts-module-declaration';
import ruleTSNamedTupleMember from './untested/rule-ts-named-tuple-member';
import ruleTSNamespaceExportDeclaration from './untested/rule-ts-namespace-export-declaration';
import ruleTSNeverKeyword from './untested/rule-ts-never-keyword';
import ruleTSNonNullExpression from './untested/rule-ts-non-null-expression';
import ruleTSNullKeyword from './untested/rule-ts-null-keyword';
import ruleTSNumberKeyword from './untested/rule-ts-number-keyword';
import ruleTSObjectKeyword from './untested/rule-ts-object-keyword';
import ruleTSOptionalType from './untested/rule-ts-optional-type';
import ruleTSParameterProperty from './untested/rule-ts-parameter-property';
import ruleTSPrivateKeyword from './untested/rule-ts-private-keyword';
import ruleTSPropertySignature from './untested/rule-ts-property-signature';
import ruleTSProtectedKeyword from './untested/rule-ts-protected-keyword';
import ruleTSPublicKeyword from './untested/rule-ts-public-keyword';
import ruleTSQualifiedName from './untested/rule-ts-qualified-name';
import ruleTSReadonlyKeyword from './untested/rule-ts-readonly-keyword';
import ruleTSRestType from './untested/rule-ts-rest-type';
import ruleTSSatisfiesExpression from './untested/rule-ts-satisfies-expression';
import ruleTSStaticKeyword from './untested/rule-ts-static-keyword';
import ruleTSStringKeyword from './untested/rule-ts-string-keyword';
import ruleTSSymbolKeyword from './untested/rule-ts-symbol-keyword';
import ruleTSTemplateLiteralType from './untested/rule-ts-template-literal-type';
import ruleTSThisType from './untested/rule-ts-this-type';
import ruleTSTupleType from './untested/rule-ts-tuple-type';
import ruleTSTypeAnnotation from './untested/rule-ts-type-annotation';
import ruleTSTypeAssertion from './untested/rule-ts-type-assertion';
import ruleTSTypeOperator from './untested/rule-ts-type-operator';
import ruleTSTypeParameter from './untested/rule-ts-type-parameter';
import ruleTSTypeParameterDeclaration from './untested/rule-ts-type-parameter-declaration';
import ruleTSTypeParameterInstantiation from './untested/rule-ts-type-parameter-instantiation';
import ruleTSTypePredicate from './untested/rule-ts-type-predicate';
import ruleTSTypeQuery from './untested/rule-ts-type-query';
import ruleTSTypeReference from './untested/rule-ts-type-reference';
import ruleTSUndefinedKeyword from './untested/rule-ts-undefined-keyword';
import ruleTSUnionType from './untested/rule-ts-union-type';
import ruleTSUnknownKeyword from './untested/rule-ts-unknown-keyword';
import ruleTSVoidKeyword from './untested/rule-ts-void-keyword';
import ruleUnaryExpression from './untested/rule-unary-expression';
import ruleUpdateExpression from './untested/rule-update-expression';
import ruleVariableDeclaration from './untested/rule-variable-declaration';
import ruleVariableDeclarator from './untested/rule-variable-declarator';
import ruleWithStatement from './untested/rule-with-statement';
import ruleYieldExpression from './untested/rule-yield-expression';
/* AUTO_GEN:IMPORT:UNTESTED */

export const pluginEmptyLines = {
  meta: {
    name: META.name,
    version: META.version,
  },
  rules: {

/* AUTO_GEN:RULE:TESTED */
    'array': ruleArrayExpression,
    'array-expression': ruleArrayExpression,
    'array-assignment': ruleArrayPattern,
    'array-pattern': ruleArrayPattern,
    'arrow-function-expression': ruleArrowFunctionExpression,
    'binary': ruleBinary,
    'binary-expression': ruleBinaryExpression,
    'call-expression': ruleCallExpression,
    'class-body': ruleClassBody,
    'ternary': ruleConditionalExpression,
    'conditional-expression': ruleConditionalExpression,
    'do-while-statement': ruleDoWhileStatement,
    'export': ruleExport,
    'export-named-declaration': ruleExportNamedDeclaration,
    'for': ruleFor,
    'for-in-statement': ruleForInStatement,
    'for-of-statement': ruleForOfStatement,
    'for-statement': ruleForStatement,
    'function': ruleFunction,
    'function-declaration': ruleFunctionDeclaration,
    'function-expression': ruleFunctionExpression,
    'function-parameters': ruleFunctionParameters,
    'if': ruleIfStatement,
    'if-statement': ruleIfStatement,
    'import': ruleImport,
    'import-declaration': ruleImportDeclaration,
    'import-expression': ruleImportExpression,
    'jsx': ruleJSX,
    'jsx-closing': ruleJSXClosing,
    'jsx-closing-element': ruleJSXClosingElement,
    'jsx-closing-fragment': ruleJSXClosingFragment,
    'jsx-element': ruleJSXElement,
    'jsx-empty-expression': ruleJSXEmptyExpression,
    'jsx-expression-container': ruleJSXExpressionContainer,
    'jsx-fragment': ruleJSXFragment,
    'jsx-opening': ruleJSXOpening,
    'jsx-opening-element': ruleJSXOpeningElement,
    'jsx-opening-fragment': ruleJSXOpeningFragment,
    'jsx-spread-attribute': ruleJSXSpreadAttribute,
    'logical-expression': ruleLogicalExpression,
    'object': ruleObjectExpression,
    'object-expression': ruleObjectExpression,
    'object-assignment': ruleObjectPattern,
    'object-pattern': ruleObjectPattern,
    'program': ruleProgram,
    'return': ruleReturnStatement,
    'return-statement': ruleReturnStatement,
    'switch-case': ruleSwitchCase,
    'switch': ruleSwitchStatement,
    'switch-statement': ruleSwitchStatement,
    'try': ruleTryStatement,
    'try-statement': ruleTryStatement,
    'ts-interface': ruleTSInterfaceDeclaration,
    'ts-interface-declaration': ruleTSInterfaceDeclaration,
    'ts-type': ruleTSTypeAliasDeclaration,
    'ts-type-alias-declaration': ruleTSTypeAliasDeclaration,
    'ts-type-literal': ruleTSTypeLiteral,
    'while': ruleWhile,
    'while-statement': ruleWhileStatement,
/* AUTO_GEN:RULE:TESTED */

/* AUTO_GEN:RULE:UNTESTED */
    '_accessor-property': ruleAccessorProperty,
    '_assignment-expression': ruleAssignmentExpression,
    '_assignment-pattern': ruleAssignmentPattern,
    '_await-expression': ruleAwaitExpression,
    '_block-statement': ruleBlockStatement,
    '_break-statement': ruleBreakStatement,
    '_catch-clause': ruleCatchClause,
    '_chain-expression': ruleChainExpression,
    '_class-declaration': ruleClassDeclaration,
    '_class-expression': ruleClassExpression,
    '_continue-statement': ruleContinueStatement,
    '_debugger-statement': ruleDebuggerStatement,
    '_decorator': ruleDecorator,
    '_empty-statement': ruleEmptyStatement,
    '_export-all-declaration': ruleExportAllDeclaration,
    '_export-default-declaration': ruleExportDefaultDeclaration,
    '_export-specifier': ruleExportSpecifier,
    '_expression-statement': ruleExpressionStatement,
    '_identifier': ruleIdentifier,
    '_import-attribute': ruleImportAttribute,
    '_import-default-specifier': ruleImportDefaultSpecifier,
    '_import-namespace-specifier': ruleImportNamespaceSpecifier,
    '_import-specifier': ruleImportSpecifier,
    '_jsx-attribute': ruleJSXAttribute,
    '_jsx-identifier': ruleJSXIdentifier,
    '_jsx-member-expression': ruleJSXMemberExpression,
    '_jsx-namespaced-name': ruleJSXNamespacedName,
    '_jsx-spread-child': ruleJSXSpreadChild,
    '_jsx-text': ruleJSXText,
    '_labeled-statement': ruleLabeledStatement,
    '_literal': ruleLiteral,
    '_member-expression': ruleMemberExpression,
    '_meta-property': ruleMetaProperty,
    '_method-definition': ruleMethodDefinition,
    '_new-expression': ruleNewExpression,
    '_private-identifier': rulePrivateIdentifier,
    '_property': ruleProperty,
    '_property-definition': rulePropertyDefinition,
    '_rest-element': ruleRestElement,
    '_sequence-expression': ruleSequenceExpression,
    '_spread-element': ruleSpreadElement,
    '_static-block': ruleStaticBlock,
    '_super': ruleSuper,
    '_tagged-template-expression': ruleTaggedTemplateExpression,
    '_template-element': ruleTemplateElement,
    '_template-literal': ruleTemplateLiteral,
    '_this-expression': ruleThisExpression,
    '_throw-statement': ruleThrowStatement,
    '_ts-abstract-accessor-property': ruleTSAbstractAccessorProperty,
    '_ts-abstract-keyword': ruleTSAbstractKeyword,
    '_ts-abstract-method-definition': ruleTSAbstractMethodDefinition,
    '_ts-abstract-property-definition': ruleTSAbstractPropertyDefinition,
    '_ts-any-keyword': ruleTSAnyKeyword,
    '_ts-array-type': ruleTSArrayType,
    '_ts-as-expression': ruleTSAsExpression,
    '_ts-async-keyword': ruleTSAsyncKeyword,
    '_ts-big-int-keyword': ruleTSBigIntKeyword,
    '_ts-boolean-keyword': ruleTSBooleanKeyword,
    '_ts-call-signature-declaration': ruleTSCallSignatureDeclaration,
    '_ts-class-implements': ruleTSClassImplements,
    '_ts-conditional-type': ruleTSConditionalType,
    '_ts-construct-signature-declaration': ruleTSConstructSignatureDeclaration,
    '_ts-constructor-type': ruleTSConstructorType,
    '_ts-declare-function': ruleTSDeclareFunction,
    '_ts-declare-keyword': ruleTSDeclareKeyword,
    '_ts-empty-body-function-expression': ruleTSEmptyBodyFunctionExpression,
    '_ts-enum-body': ruleTSEnumBody,
    '_ts-enum-declaration': ruleTSEnumDeclaration,
    '_ts-enum-member': ruleTSEnumMember,
    '_ts-export-assignment': ruleTSExportAssignment,
    '_ts-export-keyword': ruleTSExportKeyword,
    '_ts-external-module-reference': ruleTSExternalModuleReference,
    '_ts-function-type': ruleTSFunctionType,
    '_ts-import-equals-declaration': ruleTSImportEqualsDeclaration,
    '_ts-import-type': ruleTSImportType,
    '_ts-index-signature': ruleTSIndexSignature,
    '_ts-indexed-access-type': ruleTSIndexedAccessType,
    '_ts-infer-type': ruleTSInferType,
    '_ts-instantiation-expression': ruleTSInstantiationExpression,
    '_ts-interface-body': ruleTSInterfaceBody,
    '_ts-interface-heritage': ruleTSInterfaceHeritage,
    '_ts-intersection-type': ruleTSIntersectionType,
    '_ts-intrinsic-keyword': ruleTSIntrinsicKeyword,
    '_ts-literal-type': ruleTSLiteralType,
    '_ts-mapped-type': ruleTSMappedType,
    '_ts-method-signature': ruleTSMethodSignature,
    '_ts-module-block': ruleTSModuleBlock,
    '_ts-module-declaration': ruleTSModuleDeclaration,
    '_ts-named-tuple-member': ruleTSNamedTupleMember,
    '_ts-namespace-export-declaration': ruleTSNamespaceExportDeclaration,
    '_ts-never-keyword': ruleTSNeverKeyword,
    '_ts-non-null-expression': ruleTSNonNullExpression,
    '_ts-null-keyword': ruleTSNullKeyword,
    '_ts-number-keyword': ruleTSNumberKeyword,
    '_ts-object-keyword': ruleTSObjectKeyword,
    '_ts-optional-type': ruleTSOptionalType,
    '_ts-parameter-property': ruleTSParameterProperty,
    '_ts-private-keyword': ruleTSPrivateKeyword,
    '_ts-property-signature': ruleTSPropertySignature,
    '_ts-protected-keyword': ruleTSProtectedKeyword,
    '_ts-public-keyword': ruleTSPublicKeyword,
    '_ts-qualified-name': ruleTSQualifiedName,
    '_ts-readonly-keyword': ruleTSReadonlyKeyword,
    '_ts-rest-type': ruleTSRestType,
    '_ts-satisfies-expression': ruleTSSatisfiesExpression,
    '_ts-static-keyword': ruleTSStaticKeyword,
    '_ts-string-keyword': ruleTSStringKeyword,
    '_ts-symbol-keyword': ruleTSSymbolKeyword,
    '_ts-template-literal-type': ruleTSTemplateLiteralType,
    '_ts-this-type': ruleTSThisType,
    '_ts-tuple-type': ruleTSTupleType,
    '_ts-type-annotation': ruleTSTypeAnnotation,
    '_ts-type-assertion': ruleTSTypeAssertion,
    '_ts-type-operator': ruleTSTypeOperator,
    '_ts-type-parameter': ruleTSTypeParameter,
    '_ts-type-parameter-declaration': ruleTSTypeParameterDeclaration,
    '_ts-type-parameter-instantiation': ruleTSTypeParameterInstantiation,
    '_ts-type-predicate': ruleTSTypePredicate,
    '_ts-type-query': ruleTSTypeQuery,
    '_ts-type-reference': ruleTSTypeReference,
    '_ts-undefined-keyword': ruleTSUndefinedKeyword,
    '_ts-union-type': ruleTSUnionType,
    '_ts-unknown-keyword': ruleTSUnknownKeyword,
    '_ts-void-keyword': ruleTSVoidKeyword,
    '_unary-expression': ruleUnaryExpression,
    '_update-expression': ruleUpdateExpression,
    '_variable-declaration': ruleVariableDeclaration,
    '_variable-declarator': ruleVariableDeclarator,
    '_with-statement': ruleWithStatement,
    '_yield-expression': ruleYieldExpression,
/* AUTO_GEN:RULE:UNTESTED */

  },
};
export const emptyLines = pluginEmptyLines;

export default pluginEmptyLines;


