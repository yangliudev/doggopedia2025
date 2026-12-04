---
name: play-release
description: Prepare a Doggopedia update for Google Play. Bumps the version name and Android versionCode in app.json, regenerates android/ with a clean prebuild, builds a signed release AAB and checks its signature, then writes the Play Console "What's new" text and a commit message. Use it whenever the user wants to ship, release, publish or submit an update to Google Play or the Play Store, bump the version or versionCode, build the AAB, app bundle or bundleRelease, or write release notes or "What's new", even if they only ask for one of those steps.
---

# Play release

Produces everything the user needs to upload a Doggopedia update by hand:

- `app.json` with a higher `version` and `android.versionCode`;
- a signed bundle at `android/app/build/outputs/bundle/release/app-release.aab`, checked against the upload key;
- "What's new" text for the Play Console;
- a commit message.

Don't upload to Play and don't commit or push: the user does both themselves.

Work through the steps in order. Each step protects the next: a build from a failing tree or a stale `android/` folder wastes a version code, and a bad signature only shows up as a rejected upload.

## 1. Preflight

Run these checks and stop at the first failure. Tell the user how to fix it rather than working around it.

- **Working tree.** Run `git status --short`. The bundle is built from the working tree, so every uncommitted change ships. If there are changes, list them and ask whether they belong in this release. If they don't, the user should commit or stash them first, so the release commit matches what shipped.
- **Signing files.** `credentials.json` must exist in the project root, and so must the keystore its `android.keystore.keystorePath` points to (normally `keystores/key.jks`). Both are git-ignored. Without them the build still succeeds, but the bundle is unsigned and Play rejects it. Never print the file's passwords.
- **Checks pass.** Run `npm run validate` (lint, typecheck, format check and tests). Don't ship a build that fails CI.

## 2. Choose the new version

The repo can't see Google Play, so ask the user one question round (AskUserQuestion) covering both numbers:

1. **Highest version code already on Play**, on any track. Play rejects a bundle whose code isn't higher than every code uploaded before. Offer "the current `app.json` code, N" as the recommended default. If Play is higher, pass the new code with `--version-code`.
2. **Version name bump**, with a recommendation based on what changed since the last release (see step 5 for how to find it):
   - patch: fixes only;
   - minor: new features;
   - major: a redesign or a big change in how the app works.

Then bump:

```bash
node scripts/bump-version.js <patch|minor|major|X.Y.Z> [--version-code N]
```

The script refuses a version or code that doesn't go up and prints the before and after values. Add `--dry-run` to preview without writing.

## 3. Build fresh

```bash
EXPO_NO_GIT_STATUS=1 npx expo prebuild --platform android --clean --no-install
cd android && ./gradlew bundleRelease
```

- **Why each flag:**
  - `--clean` deletes and regenerates `android/` (generated and git-ignored), so the build can't pick up native files from an older `app.json` or plugin version. The keystore lives in `keystores/`, outside `android/`, so it's safe.
  - `EXPO_NO_GIT_STATUS=1` stops prebuild pausing to ask about the dirty tree (the version bump itself makes it dirty).
  - `--no-install` skips reinstalling packages that are already installed.
- **Environment:**
  - The build needs `ANDROID_HOME`. If it's unset, use `$HOME/Library/Android/sdk`.
  - It also needs JDK 17. Check `java -version`.
- **Time:** the Gradle build takes several minutes, so give the command a 10-minute timeout or run it in the background.
- **If the build fails:** `app.json` stays bumped. That's fine, because a version code is only used up once it's uploaded. Fix the problem and rebuild without bumping again.

## 4. Check the bundle

```bash
bash .claude/skills/play-release/scripts/verify-bundle.sh
```

It prints the bundle's size, version name and version code. It confirms the bundle's signing certificate matches the upload key in `credentials.json`. If any check fails, stop and report it; don't hand over a bundle that failed.

Also check that the version it prints is the one from step 2.

## 5. Write "What's new"

**Find what changed since the version that's live on Play.**

1. The live version's code is the one the user gave in step 2.
2. Find the commit that set it:
   - `git log -G'"versionCode"' --oneline -- app.json` for releases made with this skill;
   - `git log -G'versionCode' --oneline -- android/app/build.gradle` for releases from before `android/` was generated.
3. Read `git log <that commit>..HEAD`, plus any uncommitted changes going into this release.
4. If you can't tell which commit was live, ask the user.

**Who reads it:** people browsing the Play Store, not developers.

- Say what they can now do or what got better, not how it was built.
- Leave out SDK upgrades, refactors, tests, build tooling and internal renames, unless they change something users notice (for example "the app starts faster").
- Lead with the biggest change. Use one short bullet (`•`) per change.
- Use plain text: Play doesn't render Markdown.
- Stay within Play's limit of **500 characters**. Count them, and cut the minor items before the major ones.
- Write in English (en-US), wrapped in the language tags the Play Console's release notes box uses.

Example, for the release that added the quiz, filters and comparison:

```
<en-US>
• Find your match: answer 7 quick questions to see which breeds suit your home and lifestyle
• Filter breeds by size, energy, group, and whether they're good with kids or other dogs
• Compare up to 3 favorite breeds side by side
• Breed pages now show size, weight, life span and trait ratings
• A fresh new look, with breed photos throughout and an easier-to-read dark mode
</en-US>
```

For a fixes-only release, a line like "• Fixes and improvements to keep Doggopedia running smoothly" is fine. Name a fix if users would have noticed the bug.

## 6. Hand over

End with this report, in this order:

1. **Version:** the version name and code, e.g. `1.1.0 (13)`.
2. **Bundle:** its full path and size, and that the signature matches the upload key.
3. **What's new:** the text in a code block, ready to paste, with its character count.
4. **Commit message:** in a code block for the user to commit themselves:

   ```
   chore(release): 1.1.0 (13)

   <one line per notable change in this release, if the commit also includes
   uncommitted work; otherwise leave the body out>

   <the Co-Authored-By trailer this session's attribution instructions give>
   ```

5. **Upload steps:**
   - Upload the bundle to the **internal testing** track first.
   - Install it from Play on a real phone and check that breed photos and descriptions load.
   - If it works, promote that same release to production. A promoted release keeps its version code; a fresh upload would need a new one.
   - Update the store screenshots and description if screens changed. Fresh screenshots are in `docs/screenshots/` when the README's were updated.
