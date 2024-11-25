.POSIX:
.SILENT: help _clog dep-check

SRC  = ./src
DST = ./dist

# lazy package.json meta
VER  = $(shell if [ -f "package.json" ]; then grep -o '"version": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo "0.0.0"; fi)
PKG  = $(shell if [ -f "package.json" ]; then grep -m1 -o '"name": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo "pkg"; fi)
DESC = $(shell if [ -f "package.json" ]; then grep -o '"description": *"[^"]*"' package.json | sed 's/.*: *"//; s/"//g'; else echo ""; fi)

################################################################################
# Flags (if a flag is passed directly overrides .env)
#  - make meta DEBUG=1
#  - make meta ENV=1
#  - make meta ENV=other
################################################################################

#! [0|1] build debug flag
DEBUG ?= 0
#! [0|1] eslint perf timing flag
TIMING ?= 0
#! [0|1] verbose makefile debug
MKLOG ?= 0

# poor form to set MAKEFLAGS, but this is yavascript
ifeq ($(MKLOG),0)
	MAKEFLAGS += --no-print-directory
endif


################################################################################
# Make targets
################################################################################
.PHONY: all
all: help

.PHONY: dep-check
dep-check: ## check if deps are installed
	$(MAKE) _ldone MSG="dep-check"
	sh -c '\
	[ -z "$(SRC)" ] && echo "FAILED::dep-check: missing source: \047$(SRC)\047" && exit 1; \
		command -v node >/dev/null 2>&1 || { echo "FAILED::dep-check: node is not installed and required: https://nodejs.org"; exit 1; }; \
		command -v bun >/dev/null 2>&1 || { echo "FAILED::dep-check: bun is not installed and required: https://bun.sh"; exit 1; }; \
		command -v npm >/dev/null 2>&1 || { echo "FAILED::dep-check: npm is not installed and required: https://npmjs.com"; exit 1; }; \
	'

.PHONY: build-docs
build-docs: ## build documention for rules
	@$(MAKE) _linit MSG="build-docs"
	@bun run $(SRC)/_docs_.ts
	@$(MAKE) _ldone MSG="build-docs"

.PHONY: build-declarations
build-declarations: ## build ts-declarations
	@$(MAKE) _linit MSG="build-declarations"
	@npm run ts:declaration
	@mv -v $(DST)/src/index.d.ts $(DST)
	@rm -rfv $(DST)/src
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

.PHONY: build
build:  ## lints, tests, and builds
	@$(MAKE) _linit MSG="build"
	@$(MAKE) dep-check
	@$(MAKE) lint
	@$(MAKE) test
	@$(MAKE) build-declarations
	@$(MAKE) build-docs
	@$(MAKE) build-mjs
	@$(MAKE) build-cjs
	@$(MAKE) _ldone MSG="build"

.PHONY: lint
lint: ## lints project
	@$(MAKE) _linit MSG="lint"
	npm run lint:ts
	npm run lint:es
	@$(MAKE) _ldone MSG="lint"

.PHONY: lint-fix
lint-fix: ## auto fix ESLint
	@$(MAKE) _linit MSG="lint-fix"
	npm run lint:es:fix
	@$(MAKE) _ldone MSG="lint-fix"

.PHONY: patch-eslint
patch-eslint: ## pretty test diffs & outputs _actual_.txt for easy-copy-paste
	@$(MAKE) _linit MSG="patch-eslint"
	bun install --yarn
	bunx patch-package
	@$(MAKE) _ldone MSG="patch-eslint"


# AUTO_GEN_TEST

.PHONY: test-rule-call-expression
test-rule-call-expression: ## runs test for rule-call-expression
	@$(MAKE) _linit MSG="test-rule-call-expression"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-call-expression.test.ts
	@$(MAKE) _ldone MSG="test-rule-call-expression"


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


.PHONY: test-rule-for
test-rule-for: ## runs test for rule-for
	@$(MAKE) _linit MSG="test-rule-for"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-for.test.ts
	@$(MAKE) _ldone MSG="test-rule-for"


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


.PHONY: test-rule-program
test-rule-program: ## runs test for rule-program
	@$(MAKE) _linit MSG="test-rule-program"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-program.test.ts
	@$(MAKE) _ldone MSG="test-rule-program"


.PHONY: test-rule-switch-case
test-rule-switch-case: ## runs test for rule-switch-case
	@$(MAKE) _linit MSG="test-rule-switch-case"
	@bun run --define IS_DEBUG="$(DEBUG)" $(SRC)/rule-switch-case.test.ts
	@$(MAKE) _ldone MSG="test-rule-switch-case"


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



.PHONY: test
test: ## runs all tests for all rules
	@$(MAKE) _linit MSG="test"
	@$(MAKE) test-rule-call-expression
	@$(MAKE) test-rule-for-in-statement
	@$(MAKE) test-rule-for-of-statement
	@$(MAKE) test-rule-for-statement
	@$(MAKE) test-rule-for
	@$(MAKE) test-rule-jsx-element
	@$(MAKE) test-rule-jsx-empty-expression
	@$(MAKE) test-rule-jsx-expression-container
	@$(MAKE) test-rule-jsx-fragment
	@$(MAKE) test-rule-jsx-opening-element
	@$(MAKE) test-rule-jsx-opening-fragment
	@$(MAKE) test-rule-jsx-spread-attribute
	@$(MAKE) test-rule-program
	@$(MAKE) test-rule-switch-case
	@$(MAKE) test-rule-ts-interface-declaration
	@$(MAKE) test-rule-ts-type-alias-declaration
	@$(MAKE) test-rule-ts-type-literal
	@$(MAKE) _ldone MSG="test"
# AUTO_GEN_TEST


################################################################################
# Helpers
################################################################################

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
	@$(MAKE) _clog COLOR_CODE="34" MSG="[MK]:INIT::$(MSG)" NL="2"
.PHONY: _ldone
_ldone:
	@$(MAKE) _clog COLOR_CODE="32" MSG="[MK]:DONE::$(MSG)" NL="2"
