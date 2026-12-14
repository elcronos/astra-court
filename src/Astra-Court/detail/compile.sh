#!/bin/sh
set -eu
cd "$(dirname "$0")"
export DEVELOPER_DIR="${DEVELOPER_DIR:-/Library/Developer/CommandLineTools}"
clang++ -std=c++17 -O3 pack.cpp $(pkg-config --cflags --libs libwebp libturbojpeg) -o pack
