#!/usr/bin/env bash
set -eu
PERSONAS=shop "$(dirname "$0")/../../fixtures/place-app.sh" shop buggy shop-checkout-personas.md
