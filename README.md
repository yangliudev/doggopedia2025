# Doggopedia

Doggopedia is a dog breed encyclopedia and breed finder for Android, iOS and the web, built with [Expo](https://expo.dev) and React Native. You can:

- browse and search 565 breeds, 55 of them extinct and labelled as such;
- filter about 220 common breeds by size, energy, group and how they get on with kids and other dogs;
- take a short quiz to find breeds that suit your home;
- compare your favourite breeds side by side.

Each breed page has its Wikipedia introduction, a photo, and quick facts and trait ratings where available.

<div align="center">
  <img src="./docs/screenshots/home_screen.png" alt="Breed list" width="200"/>
  <img src="./docs/screenshots/dog_information.png" alt="Breed details" width="200"/>
  <img src="./docs/screenshots/match.png" alt="Match quiz results" width="200"/>
  <img src="./docs/screenshots/compare.png" alt="Comparing favourite breeds" width="200"/>
  <img src="./docs/screenshots/favorites.png" alt="Favorites tab" width="200"/>
</div>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Testing](#testing)
- [Code quality and CI](#code-quality-and-ci)
- [Building an Android release](#building-an-android-release)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## Features

- **Breed list**: every breed in alphabetical sections with sticky letter headers. Each row shows a photo and, when known, the breed's size and group; extinct breeds are labelled. Search updates as you type and ignores case and accents, so "espanol" finds "Alano Español". A "Did you know?" card at the top shows a different dog fact each day.
- **Filters**: narrow the list by size, energy level and group, to breeds that are good with kids or other dogs, or hide extinct breeds. Filters combine with search.
- **Breed details**: the Wikipedia introduction and lead photo; quick facts (size, group, weight, height, life span) and 1–5 ratings for energy, shedding, trainability, barking and how good the breed is with kids and other dogs; a favourite toggle with animation and haptic feedback; and a link to the full article.
- **Find your match**: seven questions about your home and lifestyle, then the ten best-suited breeds with a match score.
- **Favorites**: saved breeds in a grid of photo cards, stored on the device. Compare up to three of them side by side, trait by trait.
- **Light and dark mode**: follows the system setting. Text and controls meet WCAG AA contrast in both.

## Tech stack

| Area       | Choice                                                            |
| ---------- | ----------------------------------------------------------------- |
| Framework  | Expo SDK 58, React Native 0.88 (New Architecture), React 19.3     |
| Language   | TypeScript (strict)                                               |
| Navigation | Expo Router (file-based routes in `src/app`, typed routes)        |
| Storage    | `@react-native-async-storage/async-storage`                       |
| Images     | `expo-image`, loading Wikimedia thumbnails at standard widths     |
| Icons      | `expo-symbols` (iOS), `@react-native-vector-icons/material-icons` |
| Data       | Bundled breed list and traits, plus the Wikipedia API at runtime  |
| Testing    | Jest (`jest-expo` preset) and React Native Testing Library        |
| Quality    | ESLint (`eslint-config-expo`), Prettier, GitHub Actions CI        |

## Getting started

### Prerequisites

| Tool                                     | Needed for                | Notes                                                                                           |
| ---------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------- |
| [Node.js](https://nodejs.org) 22 and npm | Everything                | Node 22.13 or later. The version is pinned in `.nvmrc`; with nvm, run `nvm use`.                |
| [Expo Go](https://expo.dev/go)           | Quickest way onto a phone | Install it from the App Store or Google Play. Expo Go only runs the newest Expo SDK.            |
| Android Studio and JDK 17                | Android emulator or build | Follow the [Expo Android setup guide](https://docs.expo.dev/workflow/android-studio-emulator/). |
| Xcode 26 or later (macOS only)           | iOS simulator or build    | Follow the [Expo iOS setup guide](https://docs.expo.dev/workflow/ios-simulator/).               |

### 1. Install dependencies

```bash
git clone https://github.com/yangliudev/doggopedia2025.git
cd doggopedia2025
npm install
```

### 2. Run the app

Pick one of the following:

```bash
npm start          # Start the Metro dev server, then scan the QR code with Expo Go
npm run android    # Build and launch the native Android app on an emulator or device
npm run ios        # Build and launch on the iOS simulator (macOS only)
npm run web        # Run in the browser
```

Notes:

- **Expo Go** is the fastest way to try the app. Doggopedia only uses modules included in the Expo SDK, so no custom native build is needed.
- The `android/` and `ios/` folders aren't committed. `npm run android` and `npm run ios` generate them from `app.json` with [Expo Prebuild](https://docs.expo.dev/workflows/continuous-native-generation/) on first run. The first build takes a few minutes.
- Don't edit `android/` or `ios/` by hand: they are regenerated, so changes are lost. Change `app.json` or add a config plugin in `plugins/` instead.
- While the dev server is running, press `a` (Android), `i` (iOS) or `w` (web) in the terminal, or `r` to reload.

## Available scripts

| Script                  | What it does                                                          |
| ----------------------- | --------------------------------------------------------------------- |
| `npm start`             | Starts the Expo dev server.                                           |
| `npm run android`       | Builds and runs the native Android app (`expo run:android`).          |
| `npm run ios`           | Builds and runs the native iOS app (`expo run:ios`).                  |
| `npm run web`           | Starts the dev server for the web.                                    |
| `npm test`              | Runs the Jest test suite.                                             |
| `npm run test:watch`    | Re-runs tests when files change.                                      |
| `npm run test:coverage` | Runs the tests and writes a coverage report to `coverage/`.           |
| `npm run lint`          | Lints the project with ESLint.                                        |
| `npm run typecheck`     | Type-checks the project with `tsc --noEmit`.                          |
| `npm run format`        | Formats every file with Prettier.                                     |
| `npm run format:check`  | Checks formatting without changing files.                             |
| `npm run validate`      | Runs lint, type-check, format check and tests: the same checks as CI. |

## Project structure

```
.
├── src/
│   ├── app/                    # Expo Router routes (thin files that re-export screens)
│   │   ├── _layout.tsx         # Root stack, navigation theme, FavoritesProvider
│   │   ├── (tabs)/             # Bottom tabs: index (Breeds), match, favorites
│   │   ├── breed/[name].tsx    # Breed detail route, e.g. /breed/Beagle
│   │   └── compare.tsx         # Compare favourite breeds
│   ├── features/               # One folder per feature: screen, view model, components
│   │   ├── breeds/             # Searchable breed list, filters, fact of the day
│   │   ├── breed-detail/       # Breed details, trait card, favourite button, navigation helper
│   │   ├── match/              # "Find your match" quiz
│   │   ├── compare/            # Side-by-side comparison of favourites
│   │   └── favorites/          # Favorites screen, context provider, storage
│   ├── components/ui/          # Shared UI: ThemedText, Card, Chip, RatingMeter, BreedThumbnail, IconSymbol, …
│   ├── hooks/                  # useTheme, useCarousel, useBreedSummary, useColorScheme
│   ├── services/wikipedia.ts   # MediaWiki API client, response cache, thumbnail URLs
│   ├── utils/                  # Search, breed info and traits, filters, match scoring
│   ├── constants/theme.ts      # Design tokens: light and dark palettes, spacing, corner radii
│   └── data/                   # Breed names, traits, photos, Wikipedia title overrides, extinct breeds
├── assets/images/              # App icons and splash image
├── plugins/                    # Expo config plugins (Android release signing)
├── scripts/                    # Maintenance scripts: version bumps, refreshing the breed photo index
├── .claude/skills/             # Claude Code skills (play-release prepares a Google Play release)
├── docs/screenshots/           # Screenshots used in this README
├── app.json                    # Expo app configuration
├── jest.config.js              # Jest configuration (+ jest.setup.ts for global mocks)
└── .github/workflows/ci.yml    # Continuous integration
```

### Conventions

- **Routes stay thin.** Files in `src/app` only re-export a screen from `src/features`. Expo Router treats every file in `src/app` as a route, so never put hooks, helpers or tests there.
- **View models.** Each screen gets its state and actions from a `use…ViewModel` hook in the same feature folder. Components stay presentational.
- **Theming.** Use `useTheme()` for colours (`const { colors } = useTheme()`) and add new colours to both palettes in `src/constants/theme.ts`, checking their contrast in both. Use `Spacing` and `Radius` from the same file for padding, gaps and corners. For text, pick a `type` (size and weight) and a `tone` (colour) on `ThemedText` rather than setting font sizes and colours. Don't hard-code any of these in components.
- **Icons.** `IconSymbol` takes SF Symbol names. iOS renders them natively; Android and web map them to Material Icons in `src/components/ui/icon-symbol.tsx`. The map is type-checked, so a misspelled Material icon name fails `npm run typecheck`.
- **Imports.** `@/…` resolves to `src/…` and `@assets/…` resolves to `assets/…`.
- **File names** are kebab-case; React components are PascalCase exports.

## How it works

### Breed data

1. **Breed list**: the names were scraped from Wikipedia's [List of dog breeds](https://en.wikipedia.org/wiki/List_of_dog_breeds) and bundled as a JSON array in `src/data/dog-breeds.json` (565 breeds). The list works offline and loads instantly. Breeds without a Wikipedia article of their own were removed in December 2026.
2. **Breed info** (`src/utils/breed-info.ts`):
   - `src/data/wikipedia-titles.json` maps a breed to its Wikipedia article when the name alone leads somewhere else. That can be a disambiguation page ("Boxer" → "Boxer (dog breed)") or an article about a place ("Havanese" would otherwise open Havana).
   - `src/data/extinct-breeds.json` lists the 55 breeds on Wikipedia's [List of extinct dog breeds](https://en.wikipedia.org/wiki/List_of_extinct_dog_breeds) (checked December 2026). Rastreador Brasileiro is left out because it has been bred back.
   - A test checks that every name in both files is in the breed list.
3. **Breed traits** (`src/utils/breed-traits.ts`): `src/data/breed-traits.json` covers 221 common, living breeds. For each breed it has a group, weight, height and lifespan ranges, and six 1–5 ratings.
   - Weight and height come from the breed's Wikipedia infobox where it gives a usable range (133 weights and 145 heights, December 2026). The rest were filled in by hand.
   - Lifespans, groups and ratings are Doggopedia's own approximate guide, written for this app and not copied from any kennel club's ratings. The app says so wherever it shows them.
   - Size is worked out from weight: small up to 10 kg, medium up to 25 kg, giant over 50 kg (or over 40 kg for breeds averaging 75 cm or taller), large in between.
   - A test checks that every entry is a living breed from the breed list, with valid ranges and ratings.
4. **Filters and matching**: `src/utils/breed-filters.ts` and `src/utils/match.ts` are pure functions over the trait data. The quiz scores each breed from 0 to 100 by how far its traits are from the answers. Ties go to the easier-going breed (trainability plus the two "good with" ratings).
5. **Breed details**: when you open a breed, `src/services/wikipedia.ts` makes one request to the [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Main_page) (`prop=extracts|pageimages`). The request returns the article's plain-text introduction and its lead image, and follows redirects. Results are cached for the app session, so revisiting a breed doesn't refetch.
6. **Images**: the breed page shows the lead image from its Wikipedia request. Everywhere else (list rows, favourites, match results and the compare table), photos come from `src/data/breed-images.json`, a bundled index of 546 breeds' lead images, so a screen of thumbnails needs no API requests. Images load directly from Wikimedia:
   - Wikimedia only serves thumbnails at its standard widths and rejects other sizes. `sizeThumbnailUrl` picks the smallest of 120, 250, 330 and 500 px that covers the image at the screen's pixel density.
   - Wikimedia blocks generic HTTP-library User-Agents, so `wikimediaImageSource` sends a `Doggopedia/1.0` User-Agent with each image request.
   - After changing the breed list or the Wikipedia title overrides, refresh the index with `node scripts/update-breed-images.mjs`.

### Favorites

`FavoritesProvider` (`src/features/favorites/favorites-provider.tsx`) holds the list of favourite breed names for the whole app. Changes show immediately and are saved to AsyncStorage under the key `dogFavorites`. If saving fails, the change is rolled back and an error alert is shown.

## Testing

Tests use Jest with the `jest-expo` preset and [React Native Testing Library](https://callstack.github.io/react-native-testing-library/). Each test file sits next to the code it covers (`*.test.ts` / `*.test.tsx`).

```bash
npm test                 # run everything once
npm run test:watch       # watch mode
npm run test:coverage    # with coverage (report in coverage/lcov-report/index.html)
npx jest src/utils       # run a subset
```

What is covered:

- **Pure logic:** search normalisation, filtering and grouping (`utils/breeds`); Wikipedia title overrides, extinct breeds and the consistency of both data files (`utils/breed-info`); the fact-of-the-day index (`utils/daily-index`); trait lookups, size classes and the trait data file (`utils/breed-traits`); list filters (`utils/breed-filters`); quiz scoring (`utils/match`); the Wikipedia client's URL encoding, response parsing, caching and thumbnail sizing (`services/wikipedia`); the breed photo index (`utils/breed-images`); favourites storage, including corrupt data (`favorites-storage`).
- **Hooks and state:** `useCarousel`, `useBreedSummary` (including stale responses), and `FavoritesProvider` (toggle, persistence, rollback).
- **Screens and components:** searching and filtering the breed list, the fact of the day, extinct labels and opening a breed; the breed detail loading, error and favouriting flows, trait card and Wikipedia link; the Favorites empty state, list, removal and Compare button; the compare screen; the match quiz from first question to results.
- **Build config:** the release-signing config plugin's changes to `build.gradle` (`plugins/with-release-signing`).

React Native Testing Library 14 is async: `await` every `render`, `renderHook`, `fireEvent` and `act` call.

`jest.setup.ts` mocks AsyncStorage, `expo-haptics` and `expo-web-browser` globally. Tests that need network data mock `fetch` or `fetchBreedSummary`, so the suite never calls Wikipedia.

## Code quality and CI

- **ESLint** uses Expo's recommended config, with `eslint-config-prettier` so it doesn't conflict with Prettier.
- **Prettier** formats the code (`.prettierrc`). The VS Code workspace recommends the Prettier and Expo extensions.
- **TypeScript** runs in strict mode.
- **GitHub Actions** (`.github/workflows/ci.yml`) runs lint, type-check, format check and tests with coverage on every push and pull request to `main`.

Run `npm run validate` before pushing to catch the same problems locally.

## Building an Android release

`android/` is generated by `npx expo prebuild` and isn't committed. Release signing comes from a config plugin, `plugins/with-release-signing.js`, which adds a release signing config to `android/app/build.gradle` every time the folder is generated. The config reads `credentials.json`.

1. **Put your upload keystore in `keystores/`** in the project root (for example `keystores/key.jks`). The folder is git-ignored. Keep a backup somewhere outside the project too: the keystore can't be recreated.

2. **Create `credentials.json`** in the project root. It is git-ignored; never commit it. It points to your upload keystore:

   ```json
   {
     "android": {
       "keystore": {
         "keystorePath": "keystores/<your-keystore>.jks",
         "keystorePassword": "<keystore password>",
         "keyAlias": "<key alias>",
         "keyPassword": "<key password>"
       }
     }
   }
   ```

   A relative `keystorePath` is resolved from the project root.

3. **Bump the version** in `app.json`. `android.versionCode` must go up for every Play Store upload; `version` is the version name users see. The bump script raises both:

   ```bash
   node scripts/bump-version.js minor          # or patch, major, or an exact version like 1.2.0
   node scripts/bump-version.js patch --version-code 20   # when Play already has a higher code
   ```

   Add `--dry-run` to preview the change without writing it.

4. **Generate `android/` and build the app bundle:**

   ```bash
   npx expo prebuild --platform android --clean
   cd android
   ./gradlew bundleRelease
   ```

   The signed bundle is written to `android/app/build/outputs/bundle/release/app-release.aab`. Upload it in the Google Play Console.

   To check that the bundle is signed with your upload key, not the debug key, run `bash .claude/skills/play-release/scripts/verify-bundle.sh`.

**With Claude Code**, run `/play-release` to do steps 3 and 4. It also checks the bundle's signature and drafts the Play Console "What's new" text.

Release builds are shrunk with R8 (`android.enableMinifyInReleaseBuilds` in the generated `gradle.properties`). Test a release build on a device before uploading; R8 problems only show up at runtime.

## Troubleshooting

| Problem                                                 | Fix                                                                                                                                                                                                   |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stale bundle or odd Metro errors                        | Restart with a clean cache: `npx expo start --clear`.                                                                                                                                                 |
| TypeScript says a route like `/breed/[name]` is invalid | Run `npx expo start` once. It regenerates the typed-route definitions in `.expo/types/`.                                                                                                              |
| `npm run android` can't find a device                   | Start an emulator from Android Studio (Device Manager) or connect a phone with USB debugging, then check that `adb devices` lists it.                                                                 |
| Breed photos or descriptions don't load                 | The device needs internet access to reach `en.wikipedia.org` (descriptions) and `upload.wikimedia.org` and `thumb.wikimedia.org` (photos). Revisit the breed to retry; failed requests aren't cached. |
| Release build fails with signing errors                 | Check that `credentials.json` exists in the project root and that `keystorePath` is correct relative to the project root.                                                                             |
| Gradle says "SDK location not found"                    | Set `ANDROID_HOME` to your Android SDK, usually `~/Library/Android/sdk` on macOS.                                                                                                                     |
| A native setting in `app.json` doesn't take effect      | Regenerate the native project: `npx expo prebuild --clean`.                                                                                                                                           |

## Contributing

- [Report an issue](https://github.com/yangliudev/doggopedia2025/issues): bugs and feature ideas are welcome.
- [Follow for updates](https://github.com/yangliudev).

For pull requests: create a branch, make your change with tests, run `npm run validate`, and open a PR against `main`.

## License

No license has been specified for this project yet.
