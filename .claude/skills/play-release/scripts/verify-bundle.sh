#!/usr/bin/env bash
# Checks the release bundle before it goes to Google Play:
# - prints the version name and code it was built with;
# - confirms it's signed with the upload key that credentials.json points to.
#   A bundle signed with the debug key, or not signed at all, is rejected by
#   Play, and the signing plugin builds one quietly if credentials.json is
#   missing or wrong.
# Run from the project root: bash .claude/skills/play-release/scripts/verify-bundle.sh
# Exits non-zero if a check fails. Never prints the keystore passwords.
set -euo pipefail

AAB=android/app/build/outputs/bundle/release/app-release.aab
GRADLE=android/app/build.gradle

if [ ! -f "$AAB" ]; then
  echo "FAIL: no bundle at $AAB. Build it with: cd android && ./gradlew bundleRelease"
  exit 1
fi
echo "Bundle:  $AAB ($(du -h "$AAB" | cut -f1 | tr -d ' '), built $(date -r "$AAB" '+%Y-%m-%d %H:%M'))"
echo "Version: $(grep -Eo 'versionName "[^"]+"' "$GRADLE" | cut -d'"' -f2) (versionCode $(grep -Eo 'versionCode [0-9]+' "$GRADLE" | cut -d' ' -f2))"

bundle_cert=$(keytool -printcert -jarfile "$AAB" 2>/dev/null || true)
bundle_sha=$(echo "$bundle_cert" | awk '/SHA256:/ { print $2; exit }')
if [ -z "$bundle_sha" ]; then
  echo "FAIL: the bundle isn't signed. Check that credentials.json exists and points to the upload keystore."
  exit 1
fi

if [ ! -f credentials.json ]; then
  echo "FAIL: credentials.json is missing, so the upload key can't be checked."
  exit 1
fi
keystore_path=$(node -p 'require("./credentials.json").android.keystore.keystorePath')
key_alias=$(node -p 'require("./credentials.json").android.keystore.keyAlias')
# keytool reads the password from this variable, keeping it off the command line.
STOREPASS=$(node -p 'require("./credentials.json").android.keystore.keystorePassword')
export STOREPASS
upload_sha=$(keytool -list -v -keystore "$keystore_path" -alias "$key_alias" -storepass:env STOREPASS 2>/dev/null |
  awk '/SHA256:/ { print $2; exit }')
unset STOREPASS

if [ -z "$upload_sha" ]; then
  echo "FAIL: couldn't read the upload key from $keystore_path (alias $key_alias)."
  exit 1
fi
if [ "$bundle_sha" != "$upload_sha" ]; then
  echo "FAIL: the bundle is signed by a different key than the upload key."
  echo "  Bundle signer: $(echo "$bundle_cert" | awk -F': ' '/Owner:/ { print $2; exit }')"
  echo "  Bundle SHA-256:     $bundle_sha"
  echo "  Upload key SHA-256: $upload_sha"
  exit 1
fi
echo "Signing: OK, signed with the upload key ($key_alias, SHA-256 ${upload_sha:0:23}…)"
