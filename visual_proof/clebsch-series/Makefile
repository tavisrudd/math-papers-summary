# From this directory, run make check or make update in the pinned shell:
# nix shell github:NixOS/nixpkgs/624af665418d3c65d544145b4d34ad696439570e#{texliveFull,poppler-utils}
SHELL := /bin/sh
SUMMARY_URL := https://github.com/tavisrudd/math-papers-summary
export SOURCE_DATE_EPOCH := 1797033600
export FORCE_SOURCE_DATE := 1
export LC_ALL := C
export TZ := UTC

PAGE_FILES := $(addprefix page-,$(addsuffix .png,1 2 3 4 5 6 7 8 9 10))

.PHONY: check update
check update:
	@set -eu; \
	work=$$(mktemp -d); \
	trap 'rm -rf "$$work"' EXIT; \
	for pass in 1 2; do \
		if ! pdflatex -halt-on-error -interaction=nonstopmode -output-directory="$$work" guide.tex > "$$work/build.log" 2>&1; then \
			tail -n 20 "$$work/build.log" >&2; exit 1; \
		fi; \
	done; \
	if grep -E 'Overfull|Missing character|LaTeX (Font )?Warning' "$$work/guide.log"; then exit 1; fi; \
	test "$$(pdfinfo "$$work/guide.pdf" | awk '/^Pages:/ {print $$2}')" = 10; \
	pdfinfo -url "$$work/guide.pdf" > "$$work/links"; \
	awk -v url="$(SUMMARY_URL)" '$$3 == url { count[$$1]++ } END { for (n = 1; n <= 10; n++) if (count[n] != 1) exit 1 }' "$$work/links"; \
	mkdir "$$work/pages"; \
	pdftoppm -png -r 180 "$$work/guide.pdf" "$$work/pages/page"; \
	for n in 1 2 3 4 5 6 7 8 9; do mv "$$work/pages/page-0$$n.png" "$$work/pages/page-$$n.png"; done; \
	if [ "$@" = update ]; then \
		mkdir -p pages; \
		cp "$$work/guide.pdf" guide.pdf; \
		for page in $(PAGE_FILES); do cp "$$work/pages/$$page" "pages/$$page"; done; \
		diff -qr pages "$$work/pages"; \
	else \
		cmp guide.pdf "$$work/guide.pdf"; \
		diff -qr pages "$$work/pages"; \
	fi
