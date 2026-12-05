#!/bin/bash
# Signs the seeded local demo user in to the local app at http://localhost:3192 and keeps the
# session in the cookie jar given as $1. Local development host and seed credentials only.
set -euo pipefail
jar="$1"
base='http://localhost:3192'
rm -f "$jar"

token() { sed -n "/$1/,/<\/form>/p" | grep -o 'name="authenticity_token" value="[^"]*"' | head -1 | sed 's/.*value="//;s/"$//'; }

email_page=$(curl -s -c "$jar" -b "$jar" "$base/login")
password_url=$(curl -s -i -c "$jar" -b "$jar" -X POST "$base/authentication/login" \
  --data-urlencode "authenticity_token=$(echo "$email_page" | token 'id="new_user"')" \
  --data-urlencode 'user[email]=design-system@example.test' --data-urlencode 'locale=en' \
  | grep -i '^location' | tr -d '\r' | cut -d' ' -f2)

password_page=$(curl -s -c "$jar" -b "$jar" "$password_url")
attempt=$(echo "$password_url" | sed 's/.*attempt=\([^&]*\).*/\1/')

curl -s -i -c "$jar" -b "$jar" -X POST "$base/login" \
  --data-urlencode "authenticity_token=$(echo "$password_page" | token 'action="\/login"')" \
  --data-urlencode "attempt=$attempt" --data-urlencode 'locale=en' \
  --data-urlencode 'user[password]=<seed password>' | grep -i -E '^HTTP|^location'
