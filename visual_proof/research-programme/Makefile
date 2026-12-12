# A fixed toolchain and clock make PDF and image comparisons reproducible.
export SOURCE_DATE_EPOCH = 1767225600
export FORCE_SOURCE_DATE = 1
export TZ = UTC
PIN := github:NixOS/nixpkgs/624af665418d3c65d544145b4d34ad696439570e
.PHONY: check update
check update:
	nix shell $(PIN)\#texliveFull $(PIN)\#poppler-utils $(PIN)\#python3 --command python3 build.py $@
