#!/bin/bash
set -e
DEVELOPER_DIR=/Library/Developer/CommandLineTools clang++ -O3 -ffast-math -std=c++17 msr.cpp -o msr
