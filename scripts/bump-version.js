/**
 * Bumps the app version for a store release in app.json:
 * - `expo.version`, the version name users see, by semver level or to an
 *   explicit X.Y.Z;
 * - `expo.android.versionCode`, which Google Play requires to go up with
 *   every upload, by one or to an explicit number.
 *
 * Usage:
 *   node scripts/bump-version.js <patch|minor|major|X.Y.Z> [--version-code N] [--dry-run]
 *
 * Pass --version-code when Google Play already has a higher code than
 * app.json, for example after an upload built from another branch.
 */
const fs = require("node:fs");
const path = require("node:path");

const APP_CONFIG_PATH = path.join(__dirname, "..", "app.json");
const LEVELS = ["major", "minor", "patch"];
const VERSION_PATTERN = /^(\d+)\.(\d+)\.(\d+)$/;
/** The highest version code Google Play accepts. */
const MAX_VERSION_CODE = 2100000000;
/** Expo's default when app.json sets no version code. */
const DEFAULT_VERSION_CODE = 1;

function parseVersion(version) {
  const match = VERSION_PATTERN.exec(version);
  if (!match) {
    throw new Error(`"${version}" isn't a version like 1.2.3.`);
  }
  return match.slice(1).map(Number);
}

function compareVersions(a, b) {
  const [partsA, partsB] = [parseVersion(a), parseVersion(b)];
  const index = partsA.findIndex((part, i) => part !== partsB[i]);
  return index === -1 ? 0 : partsA[index] - partsB[index];
}

/** The version after `version`: bumped by a semver level, or `target` itself. */
function nextVersion(version, target) {
  if (LEVELS.includes(target)) {
    const [major, minor, patch] = parseVersion(version);
    if (target === "major") return `${major + 1}.0.0`;
    if (target === "minor") return `${major}.${minor + 1}.0`;
    return `${major}.${minor}.${patch + 1}`;
  }
  if (compareVersions(target, version) <= 0) {
    throw new Error(
      `The new version ${target} must be higher than ${version}.`,
    );
  }
  return target;
}

/**
 * Returns a copy of the app config with the version name and Android version
 * code bumped. Keys keep their order, so app.json diffs stay small.
 */
function bumpVersion(appConfig, { target, versionCode } = {}) {
  const { expo } = appConfig;
  const currentCode = expo.android?.versionCode ?? DEFAULT_VERSION_CODE;
  const newCode = versionCode ?? currentCode + 1;

  if (!Number.isInteger(newCode) || newCode <= currentCode) {
    throw new Error(
      `The new version code must be a whole number higher than ${currentCode}.`,
    );
  }
  if (newCode > MAX_VERSION_CODE) {
    throw new Error(
      `Google Play doesn't accept version codes above ${MAX_VERSION_CODE}.`,
    );
  }

  return {
    ...appConfig,
    expo: {
      ...expo,
      version: nextVersion(expo.version, target),
      android: { ...expo.android, versionCode: newCode },
    },
  };
}

function parseArgs(args) {
  const options = { dryRun: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--dry-run") {
      options.dryRun = true;
    } else if (args[i] === "--version-code") {
      options.versionCode = Number(args[++i]);
    } else if (!args[i].startsWith("--") && options.target === undefined) {
      options.target = args[i];
    } else {
      throw new Error(`Unexpected argument "${args[i]}".`);
    }
  }
  if (options.target === undefined) {
    throw new Error(
      "Usage: node scripts/bump-version.js <patch|minor|major|X.Y.Z> [--version-code N] [--dry-run]",
    );
  }
  return options;
}

function main(args) {
  const { target, versionCode, dryRun } = parseArgs(args);
  const appConfig = JSON.parse(fs.readFileSync(APP_CONFIG_PATH, "utf8"));
  const bumped = bumpVersion(appConfig, { target, versionCode });

  const before = appConfig.expo;
  const after = bumped.expo;
  console.log(
    `Version ${before.version} → ${after.version}, ` +
      `versionCode ${before.android?.versionCode ?? DEFAULT_VERSION_CODE} → ${after.android.versionCode}` +
      (dryRun ? " (dry run, app.json not changed)" : ""),
  );
  if (!dryRun) {
    fs.writeFileSync(APP_CONFIG_PATH, `${JSON.stringify(bumped, null, 2)}\n`);
  }
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { bumpVersion, nextVersion };
