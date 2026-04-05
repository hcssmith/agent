# ── Pi Agent Docker Build & Install ──────────────────────────────────────────
#
# Targets:
#   build    – Build (or rebuild) the pi-agent Docker image
#   install  – Copy run-pi into ~/.local/bin
#   clean    – Remove the Docker image
#
# Override variables on the command line:
#   make build IMAGE_NAME=my-pi PI_VERSION=1.2.3
#   make install DESTDIR=/usr/local/bin

IMAGE_NAME ?= pi-agent
DOCKERFILE ?= Dockerfile.agent
PI_VERSION ?= latest
DESTDIR    ?= $(HOME)/.local/bin

# ── Source files the image depends on ────────────────────────────────────────
# Adding / editing any of these triggers a rebuild on the next `make build`.
BUILD_INPUTS := $(DOCKERFILE) settings.json

# ── Phony targets ────────────────────────────────────────────────────────────
.PHONY: build install clean

# ── Build ─────────────────────────────────────────────────────────────────────
# Inlined from the old build-pi script.  The image is tagged with a build-id
# label so we can cheaply detect staleness without re-pulling layers.
build: $(BUILD_INPUTS)
	@echo "Building Docker image '$(IMAGE_NAME)' from '$(DOCKERFILE)' …"
	docker build -f $(DOCKERFILE) \
		--build-arg USER_UID=$$(id -u) \
		--build-arg USER_GID=$$(id -g) \
		--build-arg PI_VERSION=$(PI_VERSION) \
		-t $(IMAGE_NAME) \
		.
	@echo "Done. Image '$(IMAGE_NAME)' is ready."

# ── Install ───────────────────────────────────────────────────────────────────
install: build
	@mkdir -p $(DESTDIR)
	@install -m 755 run-pi $(DESTDIR)/run-pi
	@echo "Installed run-pi → $(DESTDIR)/run-pi"

# ── Clean ─────────────────────────────────────────────────────────────────────
clean:
	@docker rmi $(IMAGE_NAME) 2>/dev/null || true
	@echo "Removed image '$(IMAGE_NAME)'."
