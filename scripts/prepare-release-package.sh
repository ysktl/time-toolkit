#!/usr/bin/env bash
# Shared by release CI and regular CI. Never publishes.
set -euo pipefail
cd "$(dirname "$0")/.."

# A unique directory prevents a stale tarball from passing the gate.
pack_dir=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/time-toolkit-pack.XXXXXXXX")
npm pack --foreground-scripts --pack-destination "$pack_dir"
shopt -s nullglob
tarballs=("$pack_dir"/*.tgz)
if [[ ${#tarballs[@]} != 1 || ! -f ${tarballs[0]} ]]; then
  echo "Expected exactly one packed archive" >&2
  exit 1
fi
tarball=${tarballs[0]}

# Check the same bytes that will be published. No repack after the smoke test.
digest=$(sha256sum "$tarball")
PACKAGE_SMOKE_TARBALL="$tarball" pnpm run test:package
sha256sum --check <<< "$digest"
if [[ -n ${GITHUB_OUTPUT:-} ]]; then
  printf 'tarball=%s\n' "$tarball" >> "$GITHUB_OUTPUT"
fi
