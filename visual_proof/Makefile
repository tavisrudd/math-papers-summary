# From this directory, run make check to compare both guides and all images.
PIN := github:NixOS/nixpkgs/624af665418d3c65d544145b4d34ad696439570e
.PHONY: check update
check update:
	nix shell $(PIN)\#texliveFull $(PIN)\#poppler-utils --command $(MAKE) -C clebsch-series $@
	$(MAKE) -C research-programme $@
