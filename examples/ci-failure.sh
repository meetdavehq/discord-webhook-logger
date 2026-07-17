#!/usr/bin/env bash
# Call from CI when a job fails
node src/cli.js --level=error --title="CI failed" --msg="${GITHUB_REPOSITORY} ${GITHUB_REF} run ${GITHUB_RUN_ID}"
