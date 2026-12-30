#!/bin/bash

set -eo pipefail # stop and report a failure if something goes wrong

# Version 2 dropped --staged, so it has to be given the staged changes instead
if [[ "$(betterleaks version)" =~ ^v?1\. ]]; then
  betterleaks git --pre-commit --staged --redact --no-banner --verbose
else
  # These flags stop personal git settings changing the format betterleaks reads
  git diff --cached --text --no-ext-diff --no-textconv --no-color --src-prefix=a/ --dst-prefix=b/ |
    betterleaks stdin --git-diff --redact --no-banner
fi
