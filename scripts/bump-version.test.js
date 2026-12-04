const { describe, expect, it } = require("@jest/globals");

const { bumpVersion, nextVersion } = require("./bump-version");

const APP_CONFIG = {
  expo: {
    name: "doggopedia",
    version: "1.0.12",
    android: { package: "com.doggopedia", versionCode: 12 },
    plugins: ["expo-router"],
  },
};

describe("nextVersion", () => {
  it("bumps by semver level, resetting the lower parts", () => {
    expect(nextVersion("1.2.3", "patch")).toBe("1.2.4");
    expect(nextVersion("1.2.3", "minor")).toBe("1.3.0");
    expect(nextVersion("1.2.3", "major")).toBe("2.0.0");
  });

  it("accepts an explicit version higher than the current one", () => {
    expect(nextVersion("1.0.12", "1.1.0")).toBe("1.1.0");
    expect(nextVersion("1.9.0", "1.10.0")).toBe("1.10.0");
  });

  it("rejects an explicit version that isn't higher", () => {
    expect(() => nextVersion("1.2.3", "1.2.3")).toThrow("must be higher");
    expect(() => nextVersion("1.10.0", "1.9.0")).toThrow("must be higher");
  });

  it("rejects anything that isn't a level or an X.Y.Z version", () => {
    expect(() => nextVersion("1.2.3", "1.3")).toThrow("isn't a version");
    expect(() => nextVersion("1.2.3", "v1.3.0")).toThrow("isn't a version");
    expect(() => nextVersion("1.2", "patch")).toThrow("isn't a version");
  });
});

describe("bumpVersion", () => {
  it("bumps the version name and raises the version code by one", () => {
    const { expo } = bumpVersion(APP_CONFIG, { target: "minor" });

    expect(expo.version).toBe("1.1.0");
    expect(expo.android.versionCode).toBe(13);
  });

  it("uses an explicit version code when it's higher", () => {
    const { expo } = bumpVersion(APP_CONFIG, {
      target: "patch",
      versionCode: 20,
    });

    expect(expo.android.versionCode).toBe(20);
  });

  it("rejects a version code that doesn't go up", () => {
    expect(() =>
      bumpVersion(APP_CONFIG, { target: "patch", versionCode: 12 }),
    ).toThrow("higher than 12");
    expect(() =>
      bumpVersion(APP_CONFIG, { target: "patch", versionCode: 12.5 }),
    ).toThrow("whole number");
  });

  it("rejects a version code above Google Play's limit", () => {
    expect(() =>
      bumpVersion(APP_CONFIG, { target: "patch", versionCode: 2100000001 }),
    ).toThrow("Google Play");
  });

  it("starts from Expo's default version code when none is set", () => {
    const config = { expo: { version: "1.0.0", android: {} } };

    expect(bumpVersion(config, { target: "patch" }).expo.android).toEqual({
      versionCode: 2,
    });
  });

  it("keeps every other setting and the key order, without mutating the input", () => {
    const original = JSON.stringify(APP_CONFIG);
    const bumped = bumpVersion(APP_CONFIG, { target: "patch" });

    expect(JSON.stringify(APP_CONFIG)).toBe(original);
    expect(Object.keys(bumped.expo)).toEqual(Object.keys(APP_CONFIG.expo));
    expect(Object.keys(bumped.expo.android)).toEqual([
      "package",
      "versionCode",
    ]);
    expect(bumped.expo.plugins).toEqual(["expo-router"]);
  });
});
