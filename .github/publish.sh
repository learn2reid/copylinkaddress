#!/usr/bin/env bash
set -euo pipefail

api=https://chromewebstore.googleapis.com
item="v2/publishers/${PUBLISHER}/items/ocaojalgpckjihenpmhbnampccjkjaph"
request() {
  curl --silent --show-error --fail-with-body --max-time 120 \
    -H "Authorization: Bearer $TOKEN" "$@"
}

response=$(request -X POST -H 'Content-Type: application/zip' -T "$PACKAGE" "$api/upload/$item:upload")
state=$(jq -er '.uploadState' <<<"$response")
for attempt in {1..60}; do
  [[ "$state" == IN_PROGRESS ]] || break
  sleep 5
  response=$(request "$api/$item:fetchStatus")
  state=$(jq -er '.lastAsyncUploadState' <<<"$response")
done

if [[ "$state" != SUCCEEDED ]]; then
  echo "::error::Upload state $state. Skipping submission."
  exit 1
fi

request -X POST "$api/$item:publish"
