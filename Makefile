.POSIX:
.SILENT: help _clog dep-check

SRC  = ./src
DST = ./dist

# lazy package.json meta
VER  = $(shell if [ -f "package.json" ]; then grep -o '"version": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo "0.0.0"; fi)
PKG  = $(shell if [ -f "package.json" ]; then grep -m1 -o '"name": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo "pkg"; fi)
DESC = $(shell if [ -f "package.json" ]; then grep -o '"description": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo ""; fi)

#------------------------------------------------------------------------------#
# Flags (if a flag is passed directly overrides .env)
#  - make meta DEBUG=1
#  - make meta ENV=1
#  - make meta ENV=other
#------------------------------------------------------------------------------#

#! [0|1] build debug flag
DEBUG ?= 0
#! [0|1] eslint perf timing flag
TIMING ?= 0
#! [0|1] verbose makefile debug
MKLOG ?= 0

# poor form to set MAKEFLAGS, but its preferable to package.json scripts
ifeq ($(MKLOG),0)
	MAKEFLAGS += --no-print-directory
endif

#------------------------------------------------------------------------------#
# @id::default/checks
#------------------------------------------------------------------------------#
.PHONY: all
all: help

.PHONY: aok
aok: ## check if src/deps is a-ok
	@$(MAKE) _ldone MSG="aok"
	@sh -c '\
	[ -z "$(SRC)" ] && echo "FAILED::aok: missing source: \047$(SRC)\047" && exit 1; \
		command -v bun  >/dev/null 2>&1 || { echo "FAILED::aok: bun is not installed and required: https://bun.sh"; exit 1; }; \
	'


#------------------------------------------------------------------------------#
# @id::build
#------------------------------------------------------------------------------#
.PHONY: build
build:  ## lints, tests, and builds
	@$(MAKE) _linit MSG="build"
	@$(MAKE) aok
	@$(MAKE) lint
	@$(MAKE) build-declarations
	@$(MAKE) build-mjs
	@$(MAKE) build-cjs
	@$(MAKE) regen
	@$(MAKE) _ldone MSG="build"

.PHONY: build-cjs
build-cjs:  ## build cjs export
	@$(MAKE) _linit MSG="build-cjs"
	@bun build --entrypoints $(SRC)/index.ts \
		--define IS_DEBUG="$(DEBUG)" \
		--target node \
		--format cjs \
		--packages=external \
		--sourcemap=inline > $(DST)/index.cjs
	@$(MAKE) _ldone MSG="build-cjs"

.PHONY: build-declarations
build-declarations: ## build ts-declarations
	@$(MAKE) _linit MSG="build-declarations"
	./node_modules/.bin/tsc --emitDeclarationOnly --project tsconfig.types.json
	@mv -v $(DST)/src/index.d.ts $(DST)
	@rm -rf $(DST)/src
	@$(MAKE) _ldone MSG="build-declarations"

.PHONY: build-mjs
build-mjs:  ## builds defualt js export
	@$(MAKE) _linit MSG="build-mjs"
	@bun build --entrypoints $(SRC)/index.ts \
		--outdir $(DST) \
		--define IS_DEBUG="$(DEBUG)" \
		--target node \
		--packages=external \
		--sourcemap=external
	@$(MAKE) _ldone MSG="build-mjs"


#------------------------------------------------------------------------------#
# @id::lint
#------------------------------------------------------------------------------#
.PHONY: lint-eslint
lint-eslint: ## lint project via eslint
	@$(MAKE) _linit MSG="lint-eslint"
	@./node_modules/.bin/eslint --config ./eslint.config.mjs --cache "src/"
	@$(MAKE) _ldone MSG="lint-eslint"

.PHONY: lint-eslint-fix
lint-eslint-fix: ## auto lint fix project via eslint
	@$(MAKE) _linit MSG="lint-eslint-fix"
	@./node_modules/.bin/eslint --config ./eslint.config.mjs --cache --fix  "src/"
	@$(MAKE) _ldone MSG="lint-eslint-fix"

.PHONY: lint-tsc
lint-tsc: ## lint project via tsc
	@$(MAKE) _linit MSG="lint-tsc"
	@./node_modules/.bin/tsc --noEmit --project ./tsconfig.json --pretty
	@$(MAKE) _ldone MSG="lint-tsc"

.PHONY: lint
lint: ## lints tsc/eslint project
	@$(MAKE) _linit MSG="lint"
	@./node_modules/.bin/eslint --config ./eslint.config.mjs --exit-on-fatal-error "src/"
	@$(MAKE) lint-tsc
	@$(MAKE) _ldone MSG="lint"

.PHONY: patch-eslint
patch-eslint: ## pretty test diffs & outputs _actual_.txt for easy-copy-paste
	@$(MAKE) _linit MSG="patch-eslint"
	bun install --yarn
	bunx patch-package
	@$(MAKE) _ldone MSG="patch-eslint"


#------------------------------------------------------------------------------#
# @id::make/gen/script/update
#------------------------------------------------------------------------------#
.PHONY: promote-untested
promote-untested: ## promote an untested target rule (moves/updates file/test files into src)
	@$(MAKE) _clog COLOR_CODE="31" MSG=" Enter an untested target rule name (example: rule-catch-clause)" NL="2"
	@read -p "  > " target; \
	mv ./src/untested/rule-$$target.ts ./src/rule-$$target.ts; \
	mv ./src/untested/rule-$$target.test.ts ./src/rule-$$target.test.ts;
	sed -i'' \
		-e "s|} from '../rule';|} from './rule';|" \
		"./src/rule-$$target.ts"; \
	sed -i'' \
		-e 's|^import plugin.*$$|import {\n  MID_DEFAULT,\n  MID_INLINE_HARD,\n  MID_INLINE_SOFT,\n} from '"'"'./rule'"'"';\nimport plugin from '"'"'./index'"'"';|' \
		-e "s|'_[^']*'|'$$target'|" \
		"./src/rule-$$target.test.ts"

.PHONY: deps-update
deps-update: ## updates dependencies
	@$(MAKE) _linit MSG="deps-update"
	bun update --latest
	@$(MAKE) _ldone MSG="deps-update"

.PHONY: deps-update-dry
deps-update-dry: ## list dependencies to be updated via deps-update
	@$(MAKE) _linit MSG="deps-update-dry"
	@bun outdated
	@$(MAKE) _ldone MSG="deps-update-dry"


.PHONY: regen
regen: ## update/regenerate index/makefile and makes all docs for all rules
	@$(MAKE) _linit MSG="regen"
	@bun run $(SRC)/_make_.ts
	@$(MAKE) _ldone MSG="regen"


.PHONY: regen-dry
regen-dry: export IS_DRY := 1  ## update/regenerate index/makefile and makes all docs for all rules
regen-dry:
	@$(MAKE) _linit MSG="regen-dry"
	@bun run $(SRC)/_make_.ts
	@$(MAKE) _ldone MSG="regen-dry"


#------------------------------------------------------------------------------#
# @id::Generated Tests
#------------------------------------------------------------------------------#

# AUTO_GEN:TEST

.PHONY: test-rule-array-expression
test-rule-array-expression: ## runs test for rule-array-expression
	@$(MAKE) _linit MSG="test-rule-array-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-array-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-array-expression"


.PHONY: test-rule-array-pattern
test-rule-array-pattern: ## runs test for rule-array-pattern
	@$(MAKE) _linit MSG="test-rule-array-pattern"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-array-pattern.test.ts
	@$(MAKE) _ldone MSG="test-rule-array-pattern"


.PHONY: test-rule-arrow-function-expression
test-rule-arrow-function-expression: ## runs test for rule-arrow-function-expression
	@$(MAKE) _linit MSG="test-rule-arrow-function-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-arrow-function-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-arrow-function-expression"


.PHONY: test-rule-binary
test-rule-binary: ## runs test for rule-binary
	@$(MAKE) _linit MSG="test-rule-binary"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-binary.test.ts
	@$(MAKE) _ldone MSG="test-rule-binary"


.PHONY: test-rule-binary-expression
test-rule-binary-expression: ## runs test for rule-binary-expression
	@$(MAKE) _linit MSG="test-rule-binary-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-binary-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-binary-expression"


.PHONY: test-rule-call-expression
test-rule-call-expression: ## runs test for rule-call-expression
	@$(MAKE) _linit MSG="test-rule-call-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-call-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-call-expression"


.PHONY: test-rule-class-body
test-rule-class-body: ## runs test for rule-class-body
	@$(MAKE) _linit MSG="test-rule-class-body"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-class-body.test.ts
	@$(MAKE) _ldone MSG="test-rule-class-body"


.PHONY: test-rule-conditional-expression
test-rule-conditional-expression: ## runs test for rule-conditional-expression
	@$(MAKE) _linit MSG="test-rule-conditional-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-conditional-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-conditional-expression"


.PHONY: test-rule-do-while-statement
test-rule-do-while-statement: ## runs test for rule-do-while-statement
	@$(MAKE) _linit MSG="test-rule-do-while-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-do-while-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-do-while-statement"


.PHONY: test-rule-export
test-rule-export: ## runs test for rule-export
	@$(MAKE) _linit MSG="test-rule-export"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-export.test.ts
	@$(MAKE) _ldone MSG="test-rule-export"


.PHONY: test-rule-export-named-declaration
test-rule-export-named-declaration: ## runs test for rule-export-named-declaration
	@$(MAKE) _linit MSG="test-rule-export-named-declaration"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-export-named-declaration.test.ts
	@$(MAKE) _ldone MSG="test-rule-export-named-declaration"


.PHONY: test-rule-for
test-rule-for: ## runs test for rule-for
	@$(MAKE) _linit MSG="test-rule-for"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-for.test.ts
	@$(MAKE) _ldone MSG="test-rule-for"


.PHONY: test-rule-for-in-statement
test-rule-for-in-statement: ## runs test for rule-for-in-statement
	@$(MAKE) _linit MSG="test-rule-for-in-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-for-in-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-for-in-statement"


.PHONY: test-rule-for-of-statement
test-rule-for-of-statement: ## runs test for rule-for-of-statement
	@$(MAKE) _linit MSG="test-rule-for-of-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-for-of-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-for-of-statement"


.PHONY: test-rule-for-statement
test-rule-for-statement: ## runs test for rule-for-statement
	@$(MAKE) _linit MSG="test-rule-for-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-for-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-for-statement"


.PHONY: test-rule-function
test-rule-function: ## runs test for rule-function
	@$(MAKE) _linit MSG="test-rule-function"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-function.test.ts
	@$(MAKE) _ldone MSG="test-rule-function"


.PHONY: test-rule-function-declaration
test-rule-function-declaration: ## runs test for rule-function-declaration
	@$(MAKE) _linit MSG="test-rule-function-declaration"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-function-declaration.test.ts
	@$(MAKE) _ldone MSG="test-rule-function-declaration"


.PHONY: test-rule-function-expression
test-rule-function-expression: ## runs test for rule-function-expression
	@$(MAKE) _linit MSG="test-rule-function-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-function-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-function-expression"


.PHONY: test-rule-function-parameters
test-rule-function-parameters: ## runs test for rule-function-parameters
	@$(MAKE) _linit MSG="test-rule-function-parameters"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-function-parameters.test.ts
	@$(MAKE) _ldone MSG="test-rule-function-parameters"


.PHONY: test-rule-if-statement
test-rule-if-statement: ## runs test for rule-if-statement
	@$(MAKE) _linit MSG="test-rule-if-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-if-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-if-statement"


.PHONY: test-rule-import
test-rule-import: ## runs test for rule-import
	@$(MAKE) _linit MSG="test-rule-import"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-import.test.ts
	@$(MAKE) _ldone MSG="test-rule-import"


.PHONY: test-rule-import-declaration
test-rule-import-declaration: ## runs test for rule-import-declaration
	@$(MAKE) _linit MSG="test-rule-import-declaration"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-import-declaration.test.ts
	@$(MAKE) _ldone MSG="test-rule-import-declaration"


.PHONY: test-rule-import-expression
test-rule-import-expression: ## runs test for rule-import-expression
	@$(MAKE) _linit MSG="test-rule-import-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-import-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-import-expression"


.PHONY: test-rule-jsx
test-rule-jsx: ## runs test for rule-jsx
	@$(MAKE) _linit MSG="test-rule-jsx"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx"


.PHONY: test-rule-jsx-closing
test-rule-jsx-closing: ## runs test for rule-jsx-closing
	@$(MAKE) _linit MSG="test-rule-jsx-closing"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-closing.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-closing"


.PHONY: test-rule-jsx-closing-element
test-rule-jsx-closing-element: ## runs test for rule-jsx-closing-element
	@$(MAKE) _linit MSG="test-rule-jsx-closing-element"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-closing-element.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-closing-element"


.PHONY: test-rule-jsx-closing-fragment
test-rule-jsx-closing-fragment: ## runs test for rule-jsx-closing-fragment
	@$(MAKE) _linit MSG="test-rule-jsx-closing-fragment"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-closing-fragment.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-closing-fragment"


.PHONY: test-rule-jsx-element
test-rule-jsx-element: ## runs test for rule-jsx-element
	@$(MAKE) _linit MSG="test-rule-jsx-element"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-element.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-element"


.PHONY: test-rule-jsx-empty-expression
test-rule-jsx-empty-expression: ## runs test for rule-jsx-empty-expression
	@$(MAKE) _linit MSG="test-rule-jsx-empty-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-empty-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-empty-expression"


.PHONY: test-rule-jsx-expression-container
test-rule-jsx-expression-container: ## runs test for rule-jsx-expression-container
	@$(MAKE) _linit MSG="test-rule-jsx-expression-container"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-expression-container.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-expression-container"


.PHONY: test-rule-jsx-fragment
test-rule-jsx-fragment: ## runs test for rule-jsx-fragment
	@$(MAKE) _linit MSG="test-rule-jsx-fragment"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-fragment.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-fragment"


.PHONY: test-rule-jsx-opening
test-rule-jsx-opening: ## runs test for rule-jsx-opening
	@$(MAKE) _linit MSG="test-rule-jsx-opening"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-opening.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-opening"


.PHONY: test-rule-jsx-opening-element
test-rule-jsx-opening-element: ## runs test for rule-jsx-opening-element
	@$(MAKE) _linit MSG="test-rule-jsx-opening-element"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-opening-element.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-opening-element"


.PHONY: test-rule-jsx-opening-fragment
test-rule-jsx-opening-fragment: ## runs test for rule-jsx-opening-fragment
	@$(MAKE) _linit MSG="test-rule-jsx-opening-fragment"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-opening-fragment.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-opening-fragment"


.PHONY: test-rule-jsx-spread-attribute
test-rule-jsx-spread-attribute: ## runs test for rule-jsx-spread-attribute
	@$(MAKE) _linit MSG="test-rule-jsx-spread-attribute"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-jsx-spread-attribute.test.ts
	@$(MAKE) _ldone MSG="test-rule-jsx-spread-attribute"


.PHONY: test-rule-logical-expression
test-rule-logical-expression: ## runs test for rule-logical-expression
	@$(MAKE) _linit MSG="test-rule-logical-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-logical-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-logical-expression"


.PHONY: test-rule-object-expression
test-rule-object-expression: ## runs test for rule-object-expression
	@$(MAKE) _linit MSG="test-rule-object-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-object-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-object-expression"


.PHONY: test-rule-object-pattern
test-rule-object-pattern: ## runs test for rule-object-pattern
	@$(MAKE) _linit MSG="test-rule-object-pattern"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-object-pattern.test.ts
	@$(MAKE) _ldone MSG="test-rule-object-pattern"


.PHONY: test-rule-program
test-rule-program: ## runs test for rule-program
	@$(MAKE) _linit MSG="test-rule-program"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-program.test.ts
	@$(MAKE) _ldone MSG="test-rule-program"


.PHONY: test-rule-return-statement
test-rule-return-statement: ## runs test for rule-return-statement
	@$(MAKE) _linit MSG="test-rule-return-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-return-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-return-statement"


.PHONY: test-rule-switch-case
test-rule-switch-case: ## runs test for rule-switch-case
	@$(MAKE) _linit MSG="test-rule-switch-case"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-switch-case.test.ts
	@$(MAKE) _ldone MSG="test-rule-switch-case"


.PHONY: test-rule-switch-statement
test-rule-switch-statement: ## runs test for rule-switch-statement
	@$(MAKE) _linit MSG="test-rule-switch-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-switch-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-switch-statement"


.PHONY: test-rule-try-statement
test-rule-try-statement: ## runs test for rule-try-statement
	@$(MAKE) _linit MSG="test-rule-try-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-try-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-try-statement"


.PHONY: test-rule-ts-interface-declaration
test-rule-ts-interface-declaration: ## runs test for rule-ts-interface-declaration
	@$(MAKE) _linit MSG="test-rule-ts-interface-declaration"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-ts-interface-declaration.test.ts
	@$(MAKE) _ldone MSG="test-rule-ts-interface-declaration"


.PHONY: test-rule-ts-type-alias-declaration
test-rule-ts-type-alias-declaration: ## runs test for rule-ts-type-alias-declaration
	@$(MAKE) _linit MSG="test-rule-ts-type-alias-declaration"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-ts-type-alias-declaration.test.ts
	@$(MAKE) _ldone MSG="test-rule-ts-type-alias-declaration"


.PHONY: test-rule-ts-type-literal
test-rule-ts-type-literal: ## runs test for rule-ts-type-literal
	@$(MAKE) _linit MSG="test-rule-ts-type-literal"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-ts-type-literal.test.ts
	@$(MAKE) _ldone MSG="test-rule-ts-type-literal"


.PHONY: test-rule-while
test-rule-while: ## runs test for rule-while
	@$(MAKE) _linit MSG="test-rule-while"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-while.test.ts
	@$(MAKE) _ldone MSG="test-rule-while"


.PHONY: test-rule-while-statement
test-rule-while-statement: ## runs test for rule-while-statement
	@$(MAKE) _linit MSG="test-rule-while-statement"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-while-statement.test.ts
	@$(MAKE) _ldone MSG="test-rule-while-statement"

.PHONY: test
test: ## runs all tests for all rules
	@$(MAKE) _linit MSG="test"
	@$(MAKE) test-rule-array-expression
	@$(MAKE) test-rule-array-pattern
	@$(MAKE) test-rule-arrow-function-expression
	@$(MAKE) test-rule-binary
	@$(MAKE) test-rule-binary-expression
	@$(MAKE) test-rule-call-expression
	@$(MAKE) test-rule-class-body
	@$(MAKE) test-rule-conditional-expression
	@$(MAKE) test-rule-do-while-statement
	@$(MAKE) test-rule-export
	@$(MAKE) test-rule-export-named-declaration
	@$(MAKE) test-rule-for
	@$(MAKE) test-rule-for-in-statement
	@$(MAKE) test-rule-for-of-statement
	@$(MAKE) test-rule-for-statement
	@$(MAKE) test-rule-function
	@$(MAKE) test-rule-function-declaration
	@$(MAKE) test-rule-function-expression
	@$(MAKE) test-rule-function-parameters
	@$(MAKE) test-rule-if-statement
	@$(MAKE) test-rule-import
	@$(MAKE) test-rule-import-declaration
	@$(MAKE) test-rule-import-expression
	@$(MAKE) test-rule-jsx
	@$(MAKE) test-rule-jsx-closing
	@$(MAKE) test-rule-jsx-closing-element
	@$(MAKE) test-rule-jsx-closing-fragment
	@$(MAKE) test-rule-jsx-element
	@$(MAKE) test-rule-jsx-empty-expression
	@$(MAKE) test-rule-jsx-expression-container
	@$(MAKE) test-rule-jsx-fragment
	@$(MAKE) test-rule-jsx-opening
	@$(MAKE) test-rule-jsx-opening-element
	@$(MAKE) test-rule-jsx-opening-fragment
	@$(MAKE) test-rule-jsx-spread-attribute
	@$(MAKE) test-rule-logical-expression
	@$(MAKE) test-rule-object-expression
	@$(MAKE) test-rule-object-pattern
	@$(MAKE) test-rule-program
	@$(MAKE) test-rule-return-statement
	@$(MAKE) test-rule-switch-case
	@$(MAKE) test-rule-switch-statement
	@$(MAKE) test-rule-try-statement
	@$(MAKE) test-rule-ts-interface-declaration
	@$(MAKE) test-rule-ts-type-alias-declaration
	@$(MAKE) test-rule-ts-type-literal
	@$(MAKE) test-rule-while
	@$(MAKE) test-rule-while-statement
	@$(MAKE) _ldone MSG="test"
# AUTO_GEN:TEST





#------------------------------------------------------------------------------#
# @id::helpers
#------------------------------------------------------------------------------#
.PHONY: help
help: ## display this help screen
	printf '\n\033[1;7m $(PKG) \033[0m\033[92m  v$(VER)\033[0m\n\033[2m  $(DESC)\033[0m\n\n'
	printf ' \033[1mUSEAGE\033[0m\n'
	printf '   \033[92mmake\033[0m \033[94m<target>\033[0m \033[91m[flags...]\033[0m\n\n'
	printf ' \033[1mTARGETS\033[0m\n'
	grep -hE '^[A-Za-z0-9_ \-]*?:.*##.*$$' $(MAKEFILE_LIST) \
		| sort \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "   \033[94m%-40s\033[0m %s\n", $$1, $$2}'
	printf '\n \033[1mFLAGS\033[0m\n'
	awk '/^#!/{ comment = substr($$0,3) } comment && /^[a-zA-Z][a-zA-Z0-9_-]+ ?\?=/{ printf "   \033[91m%-10s\033[0m%-28s%s\n", $$1, $$2, comment }' $(MAKEFILE_LIST) \
		| column -t -s '?=' \
		| sort


# pretty color printer
.PHONY: _clog
_clog:
	echo ""
	sh -c '\
		CLINE=$$(printf "%0.s~" $$(seq 1 $$(tput cols))); \
		[ "$(NL)" = "2" -o "$(NL)" = "3" ] && printf "\033[$(COLOR_CODE)m%s\033[0m\n" "$$CLINE"; \
		printf "\033[$(COLOR_CODE)m$(MSG)\033[0m\n"; \
		[ "$(NL)" = "2" -o "$(NL)" = "3" ] && printf "\033[$(COLOR_CODE)m%s\033[0m\n" "$$CLINE" \
	'
.PHONY: _lblue
_lblue:
	@$(MAKE) _clog COLOR_CODE="34" MSG="$(MSG)"
.PHONY: _lred
_lred:
	@$(MAKE) _clog COLOR_CODE="31" MSG="$(MSG)" NL="3"
.PHONY: _lwarn
_lwarn:
	@$(MAKE) _clog COLOR_CODE="105" MSG="$(MSG)"
.PHONY: _linit
_linit:
	@$(MAKE) _clog COLOR_CODE="34" MSG="[INIT] $(MSG)" NL="2"
.PHONY: _ldone
_ldone:
	@$(MAKE) _clog COLOR_CODE="32" MSG="[DONE] $(MSG)" NL="2"
