# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>

XPI = patch-series.xpi
IMAGE = ghcr.io/baptleduc/thunderbird-patch-series/tests
DIGEST = sha256:729f5fca6ace85695cc3e6b877a3dd99b10f0ecb21dcd453646eca40fcaaa5be

.PHONY: all build format check tests e2e demo image clean help

all: check tests build ## Check the format, run the tests and build the package

build: $(XPI) ## Build the package

$(XPI): $(shell find src -type f)
	rm -f $@
	cd src && zip -qr ../$@ . -x '.*' '*/.*' '*~'

format: ## Format the code with Prettier
	prettier --write .

check: ## Check the format with Prettier
	prettier --check .

tests: ## Run the unit and functional tests
	node --test tests/

e2e: $(XPI) ## End-to-end tests in a real, headless Thunderbird
	python3 tests/e2e.py -v

demo: $(XPI) ## Record docs/demo.gif again
	PYTHONPATH=tests python3 docs/demo/record.py

image: ## Build the image of tests/Dockerfile and push it (maintainers)
	docker build -t $(IMAGE) tests
	docker push $(IMAGE)

clean: ## Remove the package
	rm -f $(XPI)

help: ## Show this help message
	@echo "Targets:"
	@grep -hE '^[a-zA-Z0-9_-]+:.*##' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*##"}; {printf "  %-16s %s\n", $$1, $$2}'
	@echo ""
	@echo "  docker-TARGET     Run make TARGET in the CI image from ghcr.io (needs Docker):"
	@echo "                    the same tools, at the same versions"

docker-%:
	docker run --rm -v "$(CURDIR):/src" -w /src -u "$$(id -u)" -e HOME=/tmp \
		$(IMAGE)@$(DIGEST) make $*
