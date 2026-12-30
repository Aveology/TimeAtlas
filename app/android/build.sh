#!/bin/bash
# Builds the Android app into out/. Needs Node 24, Java 21 and the Android SDK (ANDROID_HOME). GitHub runs this same file.
# VERSION=1.2.0 VERSION_CODE=12 set the version. Android only installs an update whose code is not lower than the one installed.
# To sign with your own key: KEYSTORE=/path/to/key.p12 KEYSTORE_PASSWORD=... (the key inside must be called time-atlas).
set -euo pipefail
cd "$(dirname "$0")"
VERSION="${VERSION:-0.0.1}"; VERSION_CODE="${VERSION_CODE:-1}"
[[ "$VERSION" =~ ^[0-9A-Za-z.-]+$ && "$VERSION_CODE" =~ ^[0-9]+$ ]] || { echo "VERSION or VERSION_CODE looks wrong."; exit 1; }
[ -d node_modules ] || npm ci

# android/ is made afresh from Capacitor's template each time, so nothing in it is edited by hand
rm -rf android
npx cap add android
R=android/app/src/main/res
rm -rf $R/drawable-land-* $R/drawable-port-* $R/mipmap-hdpi $R/mipmap-mdpi $R/mipmap-xhdpi $R/mipmap-xxhdpi $R/mipmap-xxxhdpi
cp -r res/. $R/
sed -i.bak -e "s/versionCode 1$/versionCode $VERSION_CODE/" -e "s/versionName \"1.0\"/versionName \"$VERSION\"/" android/app/build.gradle
grep -q "versionCode $VERSION_CODE$" android/app/build.gradle && grep -q "versionName \"$VERSION\"" android/app/build.gradle || { echo "Could not set the version."; exit 1; }

if [ -z "${KEYSTORE:-}" ]; then
  echo "No key given. Signing with a throwaway one: this build cannot update an earlier install."
  T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
  KEYSTORE="$T/key.p12"; KEYSTORE_PASSWORD=throwaway
  keytool -genkeypair -storetype PKCS12 -keystore "$KEYSTORE" -alias time-atlas -keyalg RSA -keysize 3072 -validity 10000 -storepass "$KEYSTORE_PASSWORD" -dname "CN=Time Atlas test build"
fi
(cd android && ./gradlew --no-daemon assembleRelease \
  "-Pandroid.injected.signing.store.file=$KEYSTORE" "-Pandroid.injected.signing.store.password=$KEYSTORE_PASSWORD" \
  "-Pandroid.injected.signing.key.alias=time-atlas" "-Pandroid.injected.signing.key.password=$KEYSTORE_PASSWORD")
mkdir -p out
cp android/app/build/outputs/apk/release/app-release.apk "out/time-atlas-$VERSION.apk"
echo "Ready: app/android/out/time-atlas-$VERSION.apk"
