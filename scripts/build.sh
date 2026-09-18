#!/bin/bash

set -o errexit -o nounset -o pipefail

OUTPUT_DIR="${PWD}/dist"

if [ ! -d "${OUTPUT_DIR}" ]; then
  mkdir -p "${OUTPUT_DIR}"
fi

# https://emscripten.org/docs/tools_reference/settings_reference.html
COMPILE_FLAGS=(
  -sFILESYSTEM=0
  -sMODULARIZE=1
  --pre-js "${PWD}/scripts/pre-js.js"
  -sENVIRONMENT="node"
  -sINCOMING_MODULE_JS_API="[instantiateWasm]"
  -sEXPORT_ES6=1
  -sEXPORT_NAME="MainModule"
  -sUSE_LIBJPEG=1
  -o "${OUTPUT_DIR}/main.js"
)

emcc \
  "${COMPILE_FLAGS[@]}" \
  src/*.c
