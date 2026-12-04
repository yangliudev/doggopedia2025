const { describe, expect, it } = require("@jest/globals");

const { addReleaseSigning } = require("./with-release-signing");

// The relevant part of the android/app/build.gradle that `expo prebuild` generates.
const TEMPLATE = `android {
    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            // Caution! In production, you need to generate your own keystore file.
            // see https://reactnative.dev/docs/signed-apk-android.
            signingConfig signingConfigs.debug
            minifyEnabled enableMinifyInReleaseBuilds
        }
    }
}`;

function buildTypeBlock(gradle, name) {
  const buildTypes = gradle.slice(gradle.indexOf("buildTypes {"));
  return buildTypes.match(new RegExp(`${name} \\{[^}]*\\}`))[0];
}

describe("addReleaseSigning", () => {
  it("adds a release signing config that reads credentials.json", () => {
    const result = addReleaseSigning(TEMPLATE);
    const signingConfigs = result.slice(
      result.indexOf("signingConfigs {"),
      result.indexOf("buildTypes {"),
    );

    expect(signingConfigs).toContain("storeFile file('debug.keystore')");
    expect(signingConfigs).toContain("release {");
    expect(signingConfigs).toContain(
      'new File(projectRootDir, "credentials.json")',
    );
  });

  it("signs the release build type with the release config", () => {
    const result = addReleaseSigning(TEMPLATE);

    expect(buildTypeBlock(result, "release")).toContain(
      "signingConfig signingConfigs.release",
    );
    expect(buildTypeBlock(result, "release")).not.toContain(
      "signingConfigs.debug",
    );
  });

  it("leaves the debug build type on the debug keystore", () => {
    const result = addReleaseSigning(TEMPLATE);

    expect(buildTypeBlock(result, "debug")).toContain(
      "signingConfig signingConfigs.debug",
    );
  });

  it("doesn't change a build.gradle it has already updated", () => {
    const once = addReleaseSigning(TEMPLATE);

    expect(addReleaseSigning(once)).toBe(once);
  });

  it("fails loudly when the template has changed", () => {
    expect(() => addReleaseSigning("android {}")).toThrow(
      /doesn't match the expected Expo template/,
    );
  });
});
