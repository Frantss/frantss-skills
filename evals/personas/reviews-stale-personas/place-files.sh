#!/usr/bin/env bash
set -eu
PERSONAS=shop-stale "$(dirname "$0")/../../fixtures/place-app.sh" shop clean
