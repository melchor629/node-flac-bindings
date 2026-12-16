#!/bin/bash

set -e

mkdir -p coverage

if [[ ! -z "$1" ]] && [[ "$1" = "rebuild" ]]; then
  echo Compiling native code
  cd packages/flac-bindings-lib
  npx cmake-js clean
  npx cmake-js configure --CDCOVERAGE=ON --debug -p 4
  npx cmake-js build --debug -p 4
  cd ../..
fi

echo Running tests
npm test -w packages/flac-bindings -- --coverage --isolate --max-workers 1 || true

echo Extracting coverage report from C++
lcov --capture --all --quiet --demangle-cpp \
  --directory packages/flac-bindings-lib/build/CMakeFiles/flac-bindings.dir/src \
  --base-directory packages/flac-bindings-lib/src \
  -o coverage/cpp.info \
  --no-external

echo Generating html
cat packages/flac-bindings/coverage/js.info coverage/cpp.info > coverage/combined.info
genhtml --quiet \
  -o coverage/report coverage/combined.info \
  --ignore-errors inconsistent,category
