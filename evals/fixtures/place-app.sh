#!/usr/bin/env bash
# Usage: [PERSONAS=<set>] place-app.sh <app> <clean|buggy> [flow-doc]
# Copies a fixture app into the current directory and commits it, so a run can be checked for edits with git.
# PERSONAS copies evals/fixtures/personas/<set>/ into docs/personas/.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
cp -R "$here/$1/$2/." .
if [ "${3:-}" != "" ]; then
  mkdir -p flow-docs
  cp "$here/flows/$3" flow-docs/
fi
if [ "${PERSONAS:-}" != "" ]; then
  mkdir -p docs/personas
  cp -R "$here/personas/$PERSONAS/." docs/personas/
fi
git init -q
git add -A
git -c user.name=eval -c user.email=eval@example.invalid commit -qm fixture
