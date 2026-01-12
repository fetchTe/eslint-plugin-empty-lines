#------------------------------------------------------------------------------#
# @docs: www.gnu.org/software/make/manual/make.txt
# @note: compliant per POSIX.1-2024, but doesn't ascend to strict divine compliance
#      : tested against pdpmake (github.com/rmyorston/pdpmake) as .POSIX is a lie
# @cred: github.com/fetchTe/bun-make
#------------------------------------------------------------------------------#
.PRAGMA: command_comment posix_2024
.NOTPARALLEL:


#------------------------------------------------------------------------------#
# @note: sets default (make) command e.g. if 'all: build' executes 'make build' on 'make'
#------------------------------------------------------------------------------#
.PHONY: all
all: help


#------------------------------------------------------------------------------#
# @id:filepath constants
#------------------------------------------------------------------------------#
# source dir
SRC = $(CURDIR)/src
# entrypoint
ENT = $(SRC)/index.ts

# build/output dir
DST = $(CURDIR)/dist
# test(s) (if un/not-defined or dir, recursive test search: bun.sh/docs/cli/test#run-tests)
TES = $(SRC)
# node/binaries (tsc, eslint)
NOM = $(CURDIR)/node_modules
BIN = $(NOM)/.bin
# eslint config
ESL = $(CURDIR)/eslint.config.mjs


#------------------------------------------------------------------------------#
# @id:flags (regardless of place/order, Make tenderly accepts all variable assignments)
#  > make WATCH=1 target
#  > make target WATCH=1
#  > WATCH=1 make target
#    - a shell environment variable assignment that is passed to 'make';
#      persists throughout the entire invocation, including sub/recursive ones
#------------------------------------------------------------------------------#

#: bun flags
#! [? ] bun build flag(s) (e.g: make BUN="--banner='// bake until golden brown'")
BUN ?=

#: build flags
#! [?1] builds the cjs (CommonJS) target on 'make release'
CJS ?= 1
#! [?js|mjs] default esm build extension
EXE ?= js
#! [?0] build target env (-1=bun, 0=node, 1=dom, 2=dom+iife, 3=dom+iife+userscript)
TAR ?= 0

#! [?1] builds minified (*.min.{mjs,cjs,js}) targets on 'make release'
MIN ?= 0

#: env flags
#! [?1] fail fast (bail) on the first test or lint error
BAIL ?= 1
#! [?DEV|PROD|TEST] sets the 'ENV' & 'IS_*' static build variables (else auto-set)
ENV ?= DEV
#! [?0] sets the 'IS_TEST' static build variable (always 1 if test target)
TEST ?= 0
#! [?0] sets the '--watch' flag for bun/tsc (e.g: WATCH=1 make test)
WATCH ?= 0

#: log flags
#! [?0] enables verbose logging and sets the 'IS_DEBUG' static build variable
DEBUG ?= 0
#! [?0] disables pretty-printed/log target (INIT/DONE) info
QUIET ?= 0
#! [?0] disables color logging/ANSI codes
NO_COLOR ?= 0
#! [0|1] eslint perf timing flag
TIMING ?= 0


#------------------------------------------------------------------------------#
# @id:extra customize-able bun flags
#------------------------------------------------------------------------------#
# bun shared/common flags (*.*) -> applied to both default/build & min builds
BFLG_SHR= --packages=external
# bun build lib (non-min) flags (*.{js,cjs,mjs})
BFLG_LIB= --sourcemap=linked
# bun build min flags (*.min.{js,cjs,mjs})
BFLG_MIN= --minify --sourcemap=none


#------------------------------------------------------------------------------#
# @id:cross-os variable (assumes unix-y or msys2 on windows, if not, adjust accordingly)
#------------------------------------------------------------------------------#
BIN_BUN= bun
# required for help only; otherwise optional
_VFLG  = $$([ "$(DEBUG)" = "1" ] && echo " --verbose" || echo "")
BIN_AWK= awk
CMD_RM = rm -fr $(_VFLG)
CMD_CP = cp $(_VFLG)
CMD_MK = mkdir -p $(_VFLG)
DEVNUL = /dev/null
TMCOLS = $$(tput cols 2>$(DEVNUL) || echo 0)
# for non-GNU-y make implementations (pdpmake) that follow the POSIX standard
MKFILE = $$([ -z "$(MAKEFILE_LIST)" ] && echo "./Makefile" || echo "$(MAKEFILE_LIST)")
# GNUMAKEFLAGS is for flags that do not alter behavior, per the GNU scripture
GNUMAKEFLAGS += --no-print-directory


#------------------------------------------------------------------------------#
# @id:internal
#------------------------------------------------------------------------------#
# bun .js build to target iife (acts as a conditional)
_BIIF != { [ "$(TAR)" = "2" ] || [ "$(TAR)" = "3" ]; } && echo "iife" || echo "esm"
# bun build target
_BTAR = $$( { [ "$(TAR)" = "-1" ] && echo "bun" || { [ "$(TAR)" = "0" ] && echo "node" || echo "browser"; }; })

# min logic for cjs
_MIN_CJS=$$([ "$(MIN)" = "0" ] && echo "0" || echo "$(CJS)")
# bail flag
_BAIL = $$([ "$(BAIL)" = "1" ] && echo " --bail" || echo "")
# watch flag
_WFLG = $$([ "$(WATCH)" = "1" ] && echo " --watch" || echo "")
# bun default positional
_BPOS = build
# bun format
_BFMT = esm
# bun ext file/format
_BEXE = js
# bun variable flags - if undefined ignored
_BFLG_VAR =--target=$(_BTAR) $(BFLG_SHR)
# bun output location
_BOUT =

# bun private/dynamic flags
_BFLG =
# bun '--define' env/vars - strings need to be escaped -> "\"example\""
_BFLG_DEF =--define ENV="\"$(ENV)\"" --define IS_FORMAT="\"$(_BFMT)\"" --define IS_DEBUG="$(DEBUG)" --define IS_DEV="$(IS_DEV)" --define IS_PROD="$(IS_PROD)" --define IS_TEST="$(IS_TEST)" --define IS_WATCH="$(WATCH)"
# eslint flags
_EFLG =
# tsc flags
_TFLG =

# lazy conditionals; passed to factories to set flags dynamically
# @note: re-evaluated each time they're referenced in a target, rather than being
#        evaluated at first parsed, in javascript terms: $$(cmd) is like () => cmd
IS_DEV  = $$([ "$(ENV)" = "DEV" ]  && echo 1 || echo 0)
IS_PROD = $$([ "$(ENV)" = "PROD" ]  && echo 1 || echo 0)
IS_TEST = $$([ "$(ENV)" = "TEST" ] && echo 1 || echo $(TEST))


#------------------------------------------------------------------------------#
# @id::release
#------------------------------------------------------------------------------#
.PHONY:release
release: ## clean, setup, build, lint, test, aok (everything but the kitchen sink)
	@$(MAKE) MSG="release" LEN="-1" _init
	@# rm/mk/and build fresh with ENV="TEST"
	@$(MAKE) MSG="release:test" SYM="--" COLOR="1;36" _init
	@$(CMD_RM) "$(DST)" || true
	@$(CMD_MK) "$(DST)" || { $(MAKE) MSG="failed to create $(DST)" _erro; exit 1; }
	@# buid in prod with IS_TEST (skip min builds)
	@$(MAKE) ENV="PROD" TEST="1" MIN="0" _build_code_factory || { $(MAKE) MSG="build target failed... abort" _erro; exit 1; }
	@# lint es/ts (must run indv in order to exit properly)
	@$(MAKE) MSG="release:lint" SYM="--" COLOR="1;36" _init
	@$(MAKE) BAIL="1" lint_eslint || { $(MAKE) MSG="target lint_eslint failed..." _erro; exit 1; }
	@$(MAKE) BAIL="1" lint_tsc || { $(MAKE) MSG="target lint_tsc failed..." _erro; exit 1; }
	@# run tests (could also be run pre-lint if preferred)
	@$(MAKE) test || { $(MAKE) MSG="test target failed...abort" _erro; exit 1; }
	@# everythings aok -> re-build with min builds and without IS_TEST
	@$(MAKE) MSG="release:build" SYM="--" COLOR="1;36" _init
	@$(CMD_RM) "$(DST)" || true
	@$(CMD_MK) "$(DST)" || { $(MAKE) MSG="failed to create $(DST)" _erro; exit 1; }
	@$(MAKE) ENV="PROD" TEST="0" MIN="$(MIN)" _build_code_factory  || { $(MAKE) MSG="build target failed... abort" _erro; exit 1; }
	@$(MAKE) regen  || { $(MAKE) MSG="regen target failed... abort" _erro; exit 1; }
	@$(MAKE) MSG="release" LEN="-1" _done


#------------------------------------------------------------------------------#
# @id::build targets
# @note: indv build(s) is far more reliable and provides better control of output
#------------------------------------------------------------------------------#
.PHONY: build
build: ## builds the .{js,d.ts} (skips: lint, test, and .min.* build)
	@$(MAKE) MSG="build ENV=$(ENV) -> IS_PROD=$(IS_PROD)" LEN="60" _init
	@$(MAKE) MIN="0" CJS="0" _build_code_factory
	@$(MAKE) MSG="build ENV=$(ENV) -> IS_PROD=$(IS_PROD)" LEN="60" _done

.PHONY: build_cjs
build_cjs:  ## builds the .cjs export
	@$(MAKE) _BFMT="cjs" _BEXE="cjs" _BFLG="$(BFLG_LIB)" _bun_code_factory

.PHONY: build_cjs_min
build_cjs_min:  # builds the .min.cjs export
	@$(MAKE) _BFMT="cjs" _BEXE="min.cjs" _BFLG="$(BFLG_MIN)" _bun_code_factory

.PHONY: build_esm
build_esm:  ## builds the .js (esm) export
	@$(MAKE) _BFMT="$(_BIIF)" _BEXE="$(EXE)" _BFLG="$(BFLG_LIB)" _bun_code_factory

.PHONY: build_esm_min
build_esm_min:  # builds the .min.js (esm) export
	@$(MAKE) _BFMT="$(_BIIF)" _BEXE="min.$(EXE)" _BFLG="$(BFLG_MIN)" _bun_code_factory

.PHONY: build_declarations
build_declarations: ## builds typescript .d.{ts,mts,cts} declarations
	@$(MAKE) MSG="build_declarations" _init
	@# correctness matters not, only the output, so strict/checks are disabled
	@$(BIN)/tsc --project "$(CURDIR)/tsconfig.types.json" $(_TFLG) \
		--declaration \
		--declarationMap \
		--declarationDir "$(DST)" \
		--emitDeclarationOnly \
		--noEmit false \
		--stripInternal \
		--noCheck
	@# a conveniently hacky method to generate *.d.{cts,mts}
	@echo "Array.from(new Bun.Glob('**/*.d.ts').scanSync({cwd:'$(DST)',absolute:!0})).forEach(f=>{const c=(e,d=[f,f.slice(0,-2)+e])=>{$(DEBUG) && console.log(d.join(' -> '));try{require('fs').copyFileSync(...d)}catch(c){console.error(c)}};c('cts'),c('mts')});" \
		| $(BIN_BUN) run -
	@$(MAKE) MSG="build_declarations" _done


#------------------------------------------------------------------------------#
# @id:build factory(s)
#------------------------------------------------------------------------------#
.ONESHELL:
.PHONY: _build_code_factory
_build_code_factory: # private code build .{js,cjs,mjs,d.ts}
	@# basic a-ok checks (+424µs - if curious)
	@test -d "$(SRC)" || { $(MAKE) MSG="missing source directory: $(SRC)" _erro; exit 1; }
	@test -d "$(NOM)" || { $(MAKE) MSG="missing node_modules, to fix run: make install" _erro; exit 1; }
	@command -v "$(BIN_BUN)" >$(DEVNUL) 2>&1 || { $(MAKE) MSG="bun is not installed/found and required: https://bun.sh" _erro; exit 1; }
	@# could run parrell via & or 'make -j4 build_esm build_esm ...' if need 4 speed
	@$(MAKE) build_esm || { $(MAKE) MSG="build_esm target failed... abort" _erro; exit 1; }
	@$(MAKE) build_declarations || { $(MAKE) MSG="build_declarations target failed... abort" _erro; exit 1; }
	@[ "$(CJS)" = "0" ] && true || $(MAKE) build_cjs || { $(MAKE) MSG="build_cjs target failed... abort" _erro; exit 1; }
	@# indv conds needed since pdpmake lacks .ONESHELL
	@[ "$(MIN)" = "0" ] && true || $(MAKE) build_esm_min || { $(MAKE) MSG="build_esm_min target failed... abort" _erro; exit 1; }
	@[ "$(_MIN_CJS)" = "0" ] && true || $(MAKE) build_cjs_min || { $(MAKE) MSG="build_cjs_min target failed... abort" _erro; exit 1; }

.PHONY: _bun_factory
_bun_factory: # private bun factory
	@$(MAKE) MSG="bun $(_BPOS) $(_BEXE) / $(_BFMT)" _init
	@# print/debug full command
	@[ "$(DEBUG)" != "1" ] && true || echo " $(BIN_BUN) $(_VFLG) $(_BPOS) $(BUN) $(_BFLG_VAR) $(_BFLG) $(_WFLG) $(_BAIL) $(_BFLG_DEF) $(_BOUT)"
	@# flag priority -> last takes the cake
	@$(BIN_BUN) $(_VFLG) $(_BPOS) $(BUN) $(BFLG_SHR) $(_BFLG_VAR) $(_BFLG) $(_WFLG) $(_BAIL) \
		$(_BFLG_DEF) \
		$(_BOUT)

.PHONY: _bun_code_factory
_bun_code_factory: # private bun code build (wrapper) factory
	@[ "$(_BIIF)" = "iife" ] && [ "$(_BIIF)" != "$(_BFMT)" ] && exit 0 || true
	@$(MAKE) _BPOS="build" _BOUT="--format $(_BFMT) --entry-naming \"[dir]/[name].$(_BEXE)\" --entrypoints $(ENT) --outdir \"$(DST)\"" _bun_factory


#------------------------------------------------------------------------------#
# @id::install/update
#------------------------------------------------------------------------------#
.PHONY: install
install: ## installs dependencies via bun
	@$(MAKE) MSG="install" LEN="-1" _init
	@$(BIN_BUN) $(_VFLG) install --save-text-lockfile
	@$(MAKE) MSG="install" LEN="-1" _done

.PHONY: update
update: ## updates dependencies
	@$(MAKE) MSG="update" LEN="-1" _init
	$(BIN_BUN) $(_VFLG) update --latest
	@$(MAKE) MSG="update" LEN="-1" _done

.PHONY: update_dry
update_dry: ## lists dependencies that would be updated via 'make update'
	@$(BIN_BUN) $(_VFLG) outdated


#------------------------------------------------------------------------------#
# @id::lint
# @docs: typescriptlang.org/docs/handbook/compiler-options.html
#      : eslint.org/docs/latest/use/command-line-interface
#------------------------------------------------------------------------------#
.PHONY: lint
lint: ## lints via tsc & eslint
	@$(MAKE) MSG="lint" LEN="-1" _init
	@$(MAKE) lint_tsc || exit 1
	@$(MAKE) lint_eslint || exit 1

.PHONY: _lint_eslint_factory
_lint_eslint_factory: # internal eslint factory
	@$(BIN)/eslint $(_EFLG) \
	$$([ "$(BAIL)" = "1" ] && echo " --max-warnings=0 --exit-on-fatal-error" || echo "") \
	--config $(ESL) \
	--cache \
	"$(SRC)/" && $(MAKE) COLOR="1;92" LEN="0" MSG="[PASS] lint_eslint" _pretty_printer

.PHONY: lint_eslint
lint_eslint: ## lints via eslint
	@$(MAKE) LEN="0" MSG="lint_eslint" _init
	@$(MAKE) _lint_eslint_factory \
		|| { [ "$(BAIL)" = "1" ] && $(MAKE) MSG="lint_eslint - target (lint_eslint) failed..." _erro; exit 1; }

.PHONY: lint_eslint_fix
lint_eslint_fix: ## lints and auto-fixes via eslint --fix
	@$(MAKE) LEN="0" MSG="lint_eslint_fix" _init
	@$(MAKE) _EFLG="--fix" _lint_eslint_factory

.PHONY: lint_tsc
lint_tsc: ## lints via tsc
	@$(MAKE) LEN="0" MSG="lint_tsc" _init
	@$(BIN)/tsc $(_WFLG) --noEmit --pretty --project "$(CURDIR)/tsconfig.json" && \
		$(MAKE) COLOR="1;92" LEN="0" MSG="[PASS] lint_tsc" _pretty_printer \
		|| { [ "$(BAIL)" = "1" ] && $(MAKE) MSG="lint_tsc - target (lint_tsc) failed..." _erro; exit 1; }


#------------------------------------------------------------------------------#
# @id::make/gen/script/update
#------------------------------------------------------------------------------#
.PHONY: promote_untested
promote_untested: ## promote an untested target rule (moves/updates file/test files into src/tested)
	@$(MAKE) _clog COLOR_CODE="31" MSG=" Enter an untested target rule name (example: rule-catch-clause)" NL="2"
	@read -p "  > " target; \
	mv ./src/untested/rule-$$target.ts ./src/tested/rule-$$target.ts; \
	mv ./src/untested/rule-$$target.test.ts ./src/tested/rule-$$target.test.ts;


.PHONY: regen
regen: ## update/regenerate index/makefile and makes all docs for all rules
	@$(MAKE) MSG="regen" _init
	@$(BIN_BUN) run $(SRC)/_make_.ts
	@$(MAKE) MSG="regen" _done


.PHONY: regen_dry
regen_dry: ## update/regenerate index/makefile and makes all docs for all rules
	@$(MAKE) MSG="regen_dry" _init
	@$(BIN_BUN) run $(SRC)/_make_.ts --dry
	@$(MAKE) MSG="regen_dry" _done


#------------------------------------------------------------------------------#
# @id::AUTO GENERATED TESTS -> 'make remake'
#------------------------------------------------------------------------------#

# AUTO_GEN:TEST

.PHONY: test_rule_array_expression
test_rule_array_expression: # runs test for rule-array-expression
	@$(MAKE) LEN="0" MSG="test_rule_array_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-array-expression.test.ts || { $(MAKE) MSG="target test_rule_array_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_array_expression" _done


.PHONY: test_rule_array_pattern
test_rule_array_pattern: # runs test for rule-array-pattern
	@$(MAKE) LEN="0" MSG="test_rule_array_pattern" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-array-pattern.test.ts || { $(MAKE) MSG="target test_rule_array_pattern failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_array_pattern" _done


.PHONY: test_rule_arrow_function_expression
test_rule_arrow_function_expression: # runs test for rule-arrow-function-expression
	@$(MAKE) LEN="0" MSG="test_rule_arrow_function_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-arrow-function-expression.test.ts || { $(MAKE) MSG="target test_rule_arrow_function_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_arrow_function_expression" _done


.PHONY: test_rule_binary
test_rule_binary: # runs test for rule-binary
	@$(MAKE) LEN="0" MSG="test_rule_binary" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-binary.test.ts || { $(MAKE) MSG="target test_rule_binary failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_binary" _done


.PHONY: test_rule_binary_expression
test_rule_binary_expression: # runs test for rule-binary-expression
	@$(MAKE) LEN="0" MSG="test_rule_binary_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-binary-expression.test.ts || { $(MAKE) MSG="target test_rule_binary_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_binary_expression" _done


.PHONY: test_rule_call_expression
test_rule_call_expression: # runs test for rule-call-expression
	@$(MAKE) LEN="0" MSG="test_rule_call_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-call-expression.test.ts || { $(MAKE) MSG="target test_rule_call_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_call_expression" _done


.PHONY: test_rule_class_body
test_rule_class_body: # runs test for rule-class-body
	@$(MAKE) LEN="0" MSG="test_rule_class_body" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-class-body.test.ts || { $(MAKE) MSG="target test_rule_class_body failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_class_body" _done


.PHONY: test_rule_conditional_expression
test_rule_conditional_expression: # runs test for rule-conditional-expression
	@$(MAKE) LEN="0" MSG="test_rule_conditional_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-conditional-expression.test.ts || { $(MAKE) MSG="target test_rule_conditional_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_conditional_expression" _done


.PHONY: test_rule_do_while_statement
test_rule_do_while_statement: # runs test for rule-do-while-statement
	@$(MAKE) LEN="0" MSG="test_rule_do_while_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-do-while-statement.test.ts || { $(MAKE) MSG="target test_rule_do_while_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_do_while_statement" _done


.PHONY: test_rule_export
test_rule_export: # runs test for rule-export
	@$(MAKE) LEN="0" MSG="test_rule_export" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-export.test.ts || { $(MAKE) MSG="target test_rule_export failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_export" _done


.PHONY: test_rule_export_named_declaration
test_rule_export_named_declaration: # runs test for rule-export-named-declaration
	@$(MAKE) LEN="0" MSG="test_rule_export_named_declaration" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-export-named-declaration.test.ts || { $(MAKE) MSG="target test_rule_export_named_declaration failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_export_named_declaration" _done


.PHONY: test_rule_for
test_rule_for: # runs test for rule-for
	@$(MAKE) LEN="0" MSG="test_rule_for" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-for.test.ts || { $(MAKE) MSG="target test_rule_for failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_for" _done


.PHONY: test_rule_for_in_statement
test_rule_for_in_statement: # runs test for rule-for-in-statement
	@$(MAKE) LEN="0" MSG="test_rule_for_in_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-for-in-statement.test.ts || { $(MAKE) MSG="target test_rule_for_in_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_for_in_statement" _done


.PHONY: test_rule_for_of_statement
test_rule_for_of_statement: # runs test for rule-for-of-statement
	@$(MAKE) LEN="0" MSG="test_rule_for_of_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-for-of-statement.test.ts || { $(MAKE) MSG="target test_rule_for_of_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_for_of_statement" _done


.PHONY: test_rule_for_statement
test_rule_for_statement: # runs test for rule-for-statement
	@$(MAKE) LEN="0" MSG="test_rule_for_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-for-statement.test.ts || { $(MAKE) MSG="target test_rule_for_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_for_statement" _done


.PHONY: test_rule_function
test_rule_function: # runs test for rule-function
	@$(MAKE) LEN="0" MSG="test_rule_function" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-function.test.ts || { $(MAKE) MSG="target test_rule_function failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_function" _done


.PHONY: test_rule_function_declaration
test_rule_function_declaration: # runs test for rule-function-declaration
	@$(MAKE) LEN="0" MSG="test_rule_function_declaration" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-function-declaration.test.ts || { $(MAKE) MSG="target test_rule_function_declaration failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_function_declaration" _done


.PHONY: test_rule_function_expression
test_rule_function_expression: # runs test for rule-function-expression
	@$(MAKE) LEN="0" MSG="test_rule_function_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-function-expression.test.ts || { $(MAKE) MSG="target test_rule_function_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_function_expression" _done


.PHONY: test_rule_function_parameters
test_rule_function_parameters: # runs test for rule-function-parameters
	@$(MAKE) LEN="0" MSG="test_rule_function_parameters" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-function-parameters.test.ts || { $(MAKE) MSG="target test_rule_function_parameters failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_function_parameters" _done


.PHONY: test_rule_if_statement
test_rule_if_statement: # runs test for rule-if-statement
	@$(MAKE) LEN="0" MSG="test_rule_if_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-if-statement.test.ts || { $(MAKE) MSG="target test_rule_if_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_if_statement" _done


.PHONY: test_rule_import
test_rule_import: # runs test for rule-import
	@$(MAKE) LEN="0" MSG="test_rule_import" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-import.test.ts || { $(MAKE) MSG="target test_rule_import failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_import" _done


.PHONY: test_rule_import_declaration
test_rule_import_declaration: # runs test for rule-import-declaration
	@$(MAKE) LEN="0" MSG="test_rule_import_declaration" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-import-declaration.test.ts || { $(MAKE) MSG="target test_rule_import_declaration failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_import_declaration" _done


.PHONY: test_rule_import_expression
test_rule_import_expression: # runs test for rule-import-expression
	@$(MAKE) LEN="0" MSG="test_rule_import_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-import-expression.test.ts || { $(MAKE) MSG="target test_rule_import_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_import_expression" _done


.PHONY: test_rule_jsx
test_rule_jsx: # runs test for rule-jsx
	@$(MAKE) LEN="0" MSG="test_rule_jsx" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx.test.ts || { $(MAKE) MSG="target test_rule_jsx failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx" _done


.PHONY: test_rule_jsx_closing
test_rule_jsx_closing: # runs test for rule-jsx-closing
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-closing.test.ts || { $(MAKE) MSG="target test_rule_jsx_closing failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing" _done


.PHONY: test_rule_jsx_closing_element
test_rule_jsx_closing_element: # runs test for rule-jsx-closing-element
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing_element" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-closing-element.test.ts || { $(MAKE) MSG="target test_rule_jsx_closing_element failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing_element" _done


.PHONY: test_rule_jsx_closing_fragment
test_rule_jsx_closing_fragment: # runs test for rule-jsx-closing-fragment
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing_fragment" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-closing-fragment.test.ts || { $(MAKE) MSG="target test_rule_jsx_closing_fragment failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_closing_fragment" _done


.PHONY: test_rule_jsx_element
test_rule_jsx_element: # runs test for rule-jsx-element
	@$(MAKE) LEN="0" MSG="test_rule_jsx_element" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-element.test.ts || { $(MAKE) MSG="target test_rule_jsx_element failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_element" _done


.PHONY: test_rule_jsx_empty_expression
test_rule_jsx_empty_expression: # runs test for rule-jsx-empty-expression
	@$(MAKE) LEN="0" MSG="test_rule_jsx_empty_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-empty-expression.test.ts || { $(MAKE) MSG="target test_rule_jsx_empty_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_empty_expression" _done


.PHONY: test_rule_jsx_expression_container
test_rule_jsx_expression_container: # runs test for rule-jsx-expression-container
	@$(MAKE) LEN="0" MSG="test_rule_jsx_expression_container" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-expression-container.test.ts || { $(MAKE) MSG="target test_rule_jsx_expression_container failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_expression_container" _done


.PHONY: test_rule_jsx_fragment
test_rule_jsx_fragment: # runs test for rule-jsx-fragment
	@$(MAKE) LEN="0" MSG="test_rule_jsx_fragment" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-fragment.test.ts || { $(MAKE) MSG="target test_rule_jsx_fragment failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_fragment" _done


.PHONY: test_rule_jsx_opening
test_rule_jsx_opening: # runs test for rule-jsx-opening
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-opening.test.ts || { $(MAKE) MSG="target test_rule_jsx_opening failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening" _done


.PHONY: test_rule_jsx_opening_element
test_rule_jsx_opening_element: # runs test for rule-jsx-opening-element
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening_element" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-opening-element.test.ts || { $(MAKE) MSG="target test_rule_jsx_opening_element failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening_element" _done


.PHONY: test_rule_jsx_opening_fragment
test_rule_jsx_opening_fragment: # runs test for rule-jsx-opening-fragment
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening_fragment" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-opening-fragment.test.ts || { $(MAKE) MSG="target test_rule_jsx_opening_fragment failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_opening_fragment" _done


.PHONY: test_rule_jsx_spread_attribute
test_rule_jsx_spread_attribute: # runs test for rule-jsx-spread-attribute
	@$(MAKE) LEN="0" MSG="test_rule_jsx_spread_attribute" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-jsx-spread-attribute.test.ts || { $(MAKE) MSG="target test_rule_jsx_spread_attribute failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_jsx_spread_attribute" _done


.PHONY: test_rule_logical_expression
test_rule_logical_expression: # runs test for rule-logical-expression
	@$(MAKE) LEN="0" MSG="test_rule_logical_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-logical-expression.test.ts || { $(MAKE) MSG="target test_rule_logical_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_logical_expression" _done


.PHONY: test_rule_object_expression
test_rule_object_expression: # runs test for rule-object-expression
	@$(MAKE) LEN="0" MSG="test_rule_object_expression" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-object-expression.test.ts || { $(MAKE) MSG="target test_rule_object_expression failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_object_expression" _done


.PHONY: test_rule_object_pattern
test_rule_object_pattern: # runs test for rule-object-pattern
	@$(MAKE) LEN="0" MSG="test_rule_object_pattern" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-object-pattern.test.ts || { $(MAKE) MSG="target test_rule_object_pattern failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_object_pattern" _done


.PHONY: test_rule_program
test_rule_program: # runs test for rule-program
	@$(MAKE) LEN="0" MSG="test_rule_program" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-program.test.ts || { $(MAKE) MSG="target test_rule_program failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_program" _done


.PHONY: test_rule_return_statement
test_rule_return_statement: # runs test for rule-return-statement
	@$(MAKE) LEN="0" MSG="test_rule_return_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-return-statement.test.ts || { $(MAKE) MSG="target test_rule_return_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_return_statement" _done


.PHONY: test_rule_switch_case
test_rule_switch_case: # runs test for rule-switch-case
	@$(MAKE) LEN="0" MSG="test_rule_switch_case" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-switch-case.test.ts || { $(MAKE) MSG="target test_rule_switch_case failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_switch_case" _done


.PHONY: test_rule_switch_statement
test_rule_switch_statement: # runs test for rule-switch-statement
	@$(MAKE) LEN="0" MSG="test_rule_switch_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-switch-statement.test.ts || { $(MAKE) MSG="target test_rule_switch_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_switch_statement" _done


.PHONY: test_rule_try_statement
test_rule_try_statement: # runs test for rule-try-statement
	@$(MAKE) LEN="0" MSG="test_rule_try_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-try-statement.test.ts || { $(MAKE) MSG="target test_rule_try_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_try_statement" _done


.PHONY: test_rule_ts_interface_declaration
test_rule_ts_interface_declaration: # runs test for rule-ts-interface-declaration
	@$(MAKE) LEN="0" MSG="test_rule_ts_interface_declaration" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-ts-interface-declaration.test.ts || { $(MAKE) MSG="target test_rule_ts_interface_declaration failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_ts_interface_declaration" _done


.PHONY: test_rule_ts_type_alias_declaration
test_rule_ts_type_alias_declaration: # runs test for rule-ts-type-alias-declaration
	@$(MAKE) LEN="0" MSG="test_rule_ts_type_alias_declaration" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-ts-type-alias-declaration.test.ts || { $(MAKE) MSG="target test_rule_ts_type_alias_declaration failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_ts_type_alias_declaration" _done


.PHONY: test_rule_ts_type_literal
test_rule_ts_type_literal: # runs test for rule-ts-type-literal
	@$(MAKE) LEN="0" MSG="test_rule_ts_type_literal" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-ts-type-literal.test.ts || { $(MAKE) MSG="target test_rule_ts_type_literal failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_ts_type_literal" _done


.PHONY: test_rule_while
test_rule_while: # runs test for rule-while
	@$(MAKE) LEN="0" MSG="test_rule_while" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-while.test.ts || { $(MAKE) MSG="target test_rule_while failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_while" _done


.PHONY: test_rule_while_statement
test_rule_while_statement: # runs test for rule-while-statement
	@$(MAKE) LEN="0" MSG="test_rule_while_statement" _init
	@$(BIN_BUN) run --define IS_DEBUG="$(DEBUG)" $(SRC)/tested/rule-while-statement.test.ts || { $(MAKE) MSG="target test_rule_while_statement failed..." _erro; exit 1; }
	@$(MAKE) LEN="0" MSG="test_rule_while_statement" _done

.ONESHELL:
.PHONY: test
test: ## runs all tests for all rules
	@$(MAKE) MSG="test" _init
	@$(MAKE) test_rule_array_expression || { $(MAKE) MSG="target test_rule_array_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_array_pattern || { $(MAKE) MSG="target test_rule_array_pattern failed..." _erro; exit 1; }
	@$(MAKE) test_rule_arrow_function_expression || { $(MAKE) MSG="target test_rule_arrow_function_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_binary || { $(MAKE) MSG="target test_rule_binary failed..." _erro; exit 1; }
	@$(MAKE) test_rule_binary_expression || { $(MAKE) MSG="target test_rule_binary_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_call_expression || { $(MAKE) MSG="target test_rule_call_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_class_body || { $(MAKE) MSG="target test_rule_class_body failed..." _erro; exit 1; }
	@$(MAKE) test_rule_conditional_expression || { $(MAKE) MSG="target test_rule_conditional_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_do_while_statement || { $(MAKE) MSG="target test_rule_do_while_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_export || { $(MAKE) MSG="target test_rule_export failed..." _erro; exit 1; }
	@$(MAKE) test_rule_export_named_declaration || { $(MAKE) MSG="target test_rule_export_named_declaration failed..." _erro; exit 1; }
	@$(MAKE) test_rule_for || { $(MAKE) MSG="target test_rule_for failed..." _erro; exit 1; }
	@$(MAKE) test_rule_for_in_statement || { $(MAKE) MSG="target test_rule_for_in_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_for_of_statement || { $(MAKE) MSG="target test_rule_for_of_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_for_statement || { $(MAKE) MSG="target test_rule_for_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_function || { $(MAKE) MSG="target test_rule_function failed..." _erro; exit 1; }
	@$(MAKE) test_rule_function_declaration || { $(MAKE) MSG="target test_rule_function_declaration failed..." _erro; exit 1; }
	@$(MAKE) test_rule_function_expression || { $(MAKE) MSG="target test_rule_function_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_function_parameters || { $(MAKE) MSG="target test_rule_function_parameters failed..." _erro; exit 1; }
	@$(MAKE) test_rule_if_statement || { $(MAKE) MSG="target test_rule_if_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_import || { $(MAKE) MSG="target test_rule_import failed..." _erro; exit 1; }
	@$(MAKE) test_rule_import_declaration || { $(MAKE) MSG="target test_rule_import_declaration failed..." _erro; exit 1; }
	@$(MAKE) test_rule_import_expression || { $(MAKE) MSG="target test_rule_import_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx || { $(MAKE) MSG="target test_rule_jsx failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_closing || { $(MAKE) MSG="target test_rule_jsx_closing failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_closing_element || { $(MAKE) MSG="target test_rule_jsx_closing_element failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_closing_fragment || { $(MAKE) MSG="target test_rule_jsx_closing_fragment failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_element || { $(MAKE) MSG="target test_rule_jsx_element failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_empty_expression || { $(MAKE) MSG="target test_rule_jsx_empty_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_expression_container || { $(MAKE) MSG="target test_rule_jsx_expression_container failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_fragment || { $(MAKE) MSG="target test_rule_jsx_fragment failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_opening || { $(MAKE) MSG="target test_rule_jsx_opening failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_opening_element || { $(MAKE) MSG="target test_rule_jsx_opening_element failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_opening_fragment || { $(MAKE) MSG="target test_rule_jsx_opening_fragment failed..." _erro; exit 1; }
	@$(MAKE) test_rule_jsx_spread_attribute || { $(MAKE) MSG="target test_rule_jsx_spread_attribute failed..." _erro; exit 1; }
	@$(MAKE) test_rule_logical_expression || { $(MAKE) MSG="target test_rule_logical_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_object_expression || { $(MAKE) MSG="target test_rule_object_expression failed..." _erro; exit 1; }
	@$(MAKE) test_rule_object_pattern || { $(MAKE) MSG="target test_rule_object_pattern failed..." _erro; exit 1; }
	@$(MAKE) test_rule_program || { $(MAKE) MSG="target test_rule_program failed..." _erro; exit 1; }
	@$(MAKE) test_rule_return_statement || { $(MAKE) MSG="target test_rule_return_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_switch_case || { $(MAKE) MSG="target test_rule_switch_case failed..." _erro; exit 1; }
	@$(MAKE) test_rule_switch_statement || { $(MAKE) MSG="target test_rule_switch_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_try_statement || { $(MAKE) MSG="target test_rule_try_statement failed..." _erro; exit 1; }
	@$(MAKE) test_rule_ts_interface_declaration || { $(MAKE) MSG="target test_rule_ts_interface_declaration failed..." _erro; exit 1; }
	@$(MAKE) test_rule_ts_type_alias_declaration || { $(MAKE) MSG="target test_rule_ts_type_alias_declaration failed..." _erro; exit 1; }
	@$(MAKE) test_rule_ts_type_literal || { $(MAKE) MSG="target test_rule_ts_type_literal failed..." _erro; exit 1; }
	@$(MAKE) test_rule_while || { $(MAKE) MSG="target test_rule_while failed..." _erro; exit 1; }
	@$(MAKE) test_rule_while_statement || { $(MAKE) MSG="target test_rule_while_statement failed..." _erro; exit 1; }
	@$(MAKE) MSG="test" _done
# AUTO_GEN:TEST





#------------------------------------------------------------------------------#
# @id::helpers
#------------------------------------------------------------------------------#
# color via assignment operator '!='' to execute a shell/resolve at make parse
# > CR=reset FW=fg-white-bold FD=fg-white-dim FC=fg-cyan FY=fg-yellow FB=fg-blue BW=bg-white-bold
CR != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[0m"
FW != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[1;37m"
FD != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[2;37m"
FC != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[0;36m"
FY != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[0;33m"
FB != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[0;94m"
BW != { [ "$(NO_COLOR)" = "1" ] && echo ""; } || echo "\033[1;30;47m"
NL = \n# new line (helps read-ability)

.PHONY: help
help: ## displays (this) help screen
	@printf "$(BW)#$(CR)$(FW) USAGE$(CR) $(FD)($$(npm pkg get name) v$$(npm pkg get version))$(CR)" \
		| $(BIN_AWK) --posix '{ gsub(/"/,""); printf "%s", $$0 }'
	@printf "$(NL)  $(FC)make$(CR) $(FY)[flags...]$(CR) $(FB)<target>$(CR)$(NL)$(NL)"
	@printf "$(BW)#$(CR)$(FW) TARGET$(CR)$(NL)"
	@$(BIN_AWK) --posix '/^# *@id::/ { printf "$(FD)  -------------------$(CR)$(NL)"  } \
	/^[A-Za-z0-9_ -]*:.*##.*$$/ { \
		target = $$1; gsub(/:.*/, "", target); \
		desc   = $$0; gsub(/^[^#]*##[[:space:]]*/, "", desc); \
		printf "   $(FB)%-22s$(CR)%s$(NL)", target, desc \
	}' $(MKFILE)
	@printf "$(NL)$(BW)#$(CR)$(FW) FLAGS$(CR)$(NL)"
	@$(BIN_AWK) --posix '/^#: / { printf "$(FD)  -------------------$(CR)$(NL)"  } \
	/^#!/ { comment = substr($$0, 3); } \
	comment && /^[a-zA-Z][a-zA-Z0-9_-]+ ?\?=/ { \
		printf "   $(FY)%-21s$(CR)%s$(NL)", $$1, comment; \
	}' $(MKFILE)

.PHONY: _pretty_printer
_pretty_printer: # pretty printer (tr, could be better opt, need to look at os support)
	@LEN=$${LEN:-46}; \
	[ "$${QUIET:-0}" -ne 0 ] && exit 0 || [ "$${WATCH:-0}" -eq 1 ] && exit 0; \
	[ "$$LEN" -eq -1 ] && LEN=$(TMCOLS); \
	[ "$(TMCOLS)" -eq 0 ] && LEN=0; \
	CC="$$([ "$(NO_COLOR)" = "1" ] && echo "" || echo "\033[$${COLOR:-34}m")"; \
	CL=$$(i=0; while [ $$i -lt $$LEN ]; do printf "%s" "$${SYM:--}"; i=$$((i+1)); done); \
	LL=$$([ "$$LEN" -ne 0 ] && echo "$(NL)" || echo ""); \
	printf "$${LL}$${CC}%s$(CR)$${LL}$${CC}%s$(CR)$${LL}$${CC}%s$(CR)$(NL)" "$${CL}" "$(MSG)" "$${CL}";
.PHONY: _erro
_erro:
	@$(MAKE) COLOR="1;31" MSG="[ERRO] $(MSG)" SYM="*" LEN="-1" _pretty_printer
.PHONY: _init
_init:
	@$(MAKE) MSG="[INIT] $(MSG)" _pretty_printer
.PHONY: _done
_done:
	@$(MAKE) COLOR="1;92" MSG="[DONE] $(MSG)" _pretty_printer
