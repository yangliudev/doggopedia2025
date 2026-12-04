# Doggopedia

Doggopedia is a dog breed encyclopedia for Android, iOS and the web, built with [Expo](https://expo.dev) and React Native. You can browse and search more than 570 recognised breeds, read each breed's Wikipedia introduction with a photo, learn general dog facts and care tips, and save favourite breeds on your device.

<div align="center">
  <img src="./docs/screenshots/home_screen.png" alt="Breed list" width="200"/>
  <img src="./docs/screenshots/dog_information.png" alt="Breed details" width="200"/>
  <img src="./docs/screenshots/discover.png" alt="Discover tab" width="200"/>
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

- **Breed list**: every breed in alphabetical sections with sticky letter headers. Search updates as you type and ignores case and accents, so "espanol" finds "Alano Español".
- **Breed details**: the Wikipedia introduction and lead photo, a favourite toggle with animation and haptic feedback, and a link to the full article.
- **Discover**: a fun-facts carousel, the main dog categories, a labelled anatomy diagram, collapsible care tips and shortcuts to popular breeds.
- **Favorites**: saved breeds as cards with a photo and summary. They are stored on the device and kept between launches.
- **Light and dark mode**: follows the system setting.

## Tech stack

| Area       | Choice                                                                |
| ---------- | --------------------------------------------------------------------- |
| Framework  | Expo SDK 54, React Native 0.81 (New Architecture), React 19           |
| Language   | TypeScript (strict)                                                   |
| Navigation | Expo Router 6 (file-based routes in `src/app`, typed routes)          |
| Storage    | `@react-native-async-storage/async-storage`                           |
| Images     | `expo-image`, with Wikimedia images resized through the wsrv.nl proxy |
| Data       | Bundled breed list plus the Wikipedia MediaWiki API at runtime        |
| Testing    | Jest (`jest-expo` preset) and React Native Testing Library            |
| Quality    | ESLint (`eslint-config-expo`), Prettier, GitHub Actions CI            |

## Getting started

### Prerequisites

| Tool                                     | Needed for                | Notes                                                                                           |
| ---------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------- |
| [Node.js](https://nodejs.org) 22 and npm | Everything                | The version is pinned in `.nvmrc`; with nvm, run `nvm use`.                                     |
| [Expo Go](https://expo.dev/go)           | Quickest way onto a phone | Install it from the App Store or Google Play.                                                   |
| Android Studio and JDK 17                | Android emulator or build | Follow the [Expo Android setup guide](https://docs.expo.dev/workflow/android-studio-emulator/). |
| Xcode (macOS only)                       | iOS simulator or build    | Follow the [Expo iOS setup guide](https://docs.expo.dev/workflow/ios-simulator/).               |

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
- `npm run android` compiles the committed `android/` project. The first build takes a few minutes.
- The `ios/` folder isn't committed. `npm run ios` generates it with [Expo Prebuild](https://docs.expo.dev/workflows/continuous-native-generation/) on first run.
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
│   │   ├── (tabs)/             # Bottom tabs: index (Breeds), discover, favorites
│   │   └── breed/[name].tsx    # Breed detail route, e.g. /breed/Beagle
│   ├── features/               # One folder per feature: screen, view model, components
│   │   ├── breeds/             # Searchable alphabetical breed list
│   │   ├── breed-detail/       # Breed details, favourite button, navigation helper
│   │   ├── discover/           # Facts, categories, anatomy, care tips (+ static content)
│   │   └── favorites/          # Favorites screen, context provider, storage
│   ├── components/ui/          # Shared UI: ThemedText, ThemedView, Card, IconSymbol, …
│   ├── hooks/                  # useTheme, useCarousel, useBreedSummary, useColorScheme
│   ├── services/wikipedia.ts   # MediaWiki API client, response cache, image proxy URLs
│   ├── utils/breeds.ts         # Pure search, normalisation and grouping helpers
│   ├── constants/theme.ts      # Light and dark colour palettes
│   └── data/dog-breeds.json    # Bundled list of breed names
├── assets/images/              # App icons, splash image, anatomy diagram
├── android/                    # Native Android project (committed, see below)
├── docs/screenshots/           # Screenshots used in this README
├── app.json                    # Expo app configuration
├── jest.config.js              # Jest configuration (+ jest.setup.ts for global mocks)
└── .github/workflows/ci.yml    # Continuous integration
```

### Conventions

- **Routes stay thin.** Files in `src/app` only re-export a screen from `src/features`. Expo Router treats every file in `src/app` as a route, so never put hooks, helpers or tests there.
- **View models.** Each screen gets its state and actions from a `use…ViewModel` hook in the same feature folder. Components stay presentational.
- **Theming.** Use `useTheme()` for colours (`const { colors } = useTheme()`) and add new colours to both palettes in `src/constants/theme.ts`. Don't hard-code them in components.
- **Icons.** `IconSymbol` takes SF Symbol names. iOS renders them natively; Android and web map them to Material Icons in `src/components/ui/icon-symbol.tsx`.
- **Imports.** `@/…` resolves to `src/…` and `@assets/…` resolves to `assets/…`.
- **File names** are kebab-case; React components are PascalCase exports.

## How it works

### Breed data

1. **Breed list**: the names were scraped from Wikipedia's [List of dog breeds](https://en.wikipedia.org/wiki/List_of_dog_breeds) and bundled as a JSON array in `src/data/dog-breeds.json` (574 breeds). The list works offline and loads instantly.
2. **Breed details**: when you open a breed, `src/services/wikipedia.ts` makes one request to the [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Main_page) (`prop=extracts|pageimages`). The request returns the article's plain-text introduction and its lead image, and follows redirects. Results are cached for the app session, so revisiting a breed or the Favorites tab doesn't refetch.
3. **Images**: Wikimedia image URLs are rewritten to the [wsrv.nl](https://wsrv.nl) image proxy, which resizes them and converts them to WebP. This keeps downloads small and avoids Wikimedia's hotlinking limits.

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

- **Pure logic:** search normalisation, filtering and grouping (`utils/breeds`); the Wikipedia client's URL encoding, response parsing, caching and image-proxy URLs (`services/wikipedia`); favourites storage, including corrupt data (`favorites-storage`).
- **Hooks and state:** `useCarousel`, `useBreedSummary` (including stale responses), and `FavoritesProvider` (toggle, persistence, rollback).
- **Screens and components:** searching the breed list and opening a breed; the breed detail loading, error and favouriting flows; the Favorites empty state, list and removal; the Discover carousels and links.

`jest.setup.ts` mocks AsyncStorage, `expo-haptics` and `expo-web-browser` globally. Tests that need network data mock `fetch` or `fetchBreedSummary`, so the suite never calls Wikipedia.

## Code quality and CI

- **ESLint** uses Expo's recommended config, with `eslint-config-prettier` so it doesn't conflict with Prettier.
- **Prettier** formats the code (`.prettierrc`). The VS Code workspace recommends the Prettier and Expo extensions.
- **TypeScript** runs in strict mode.
- **GitHub Actions** (`.github/workflows/ci.yml`) runs lint, type-check, format check and tests with coverage on every push and pull request to `main`.

Run `npm run validate` before pushing to catch the same problems locally.

## Building an Android release

The `android/` folder is committed on purpose: `android/app/build.gradle` contains a custom release signing config. Because of this, **don't run `npx expo prebuild --clean`** for Android; it would regenerate the folder and remove that config.

1. **Create `credentials.json`** in the project root. It is git-ignored; never commit it. It points to your upload keystore:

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

   `keystorePath` is relative to the `android/` folder. `android/keystores/` is git-ignored.

2. **Bump the version** in `android/app/build.gradle` (`versionCode` must go up for every Play Store upload):

   ```groovy
   versionCode 12
   versionName "1.0.12"
   ```

3. **Build the app bundle:**

   ```bash
   cd android
   ./gradlew bundleRelease
   ```

   The signed bundle is written to `android/app/build/outputs/bundle/release/app-release.aab`. Upload it in the Google Play Console.

> Because `android/` is committed, native settings in `app.json` (icon, splash screen, scheme, plugins and so on) are **not** applied to Android automatically. Make the matching change in `android/` by hand. `npx expo-doctor` reports this as a warning, which is expected for this project.

## Troubleshooting

| Problem                                                 | Fix                                                                                                                                    |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Stale bundle or odd Metro errors                        | Restart with a clean cache: `npx expo start --clear`.                                                                                  |
| TypeScript says a route like `/breed/[name]` is invalid | Run `npx expo start` once. It regenerates the typed-route definitions in `.expo/types/`.                                               |
| `npm run android` can't find a device                   | Start an emulator from Android Studio (Device Manager) or connect a phone with USB debugging, then check that `adb devices` lists it.  |
| Breed photos or descriptions don't load                 | The device needs internet access to reach `en.wikipedia.org` and `wsrv.nl`. Revisit the breed to retry; failed requests aren't cached. |
| Release build fails with signing errors                 | Check that `credentials.json` exists in the project root and that `keystorePath` is correct relative to `android/`.                    |

## Contributing

- [Report an issue](https://github.com/yangliudev/doggopedia2025/issues): bugs and feature ideas are welcome.
- [Follow for updates](https://github.com/yangliudev).

For pull requests: create a branch, make your change with tests, run `npm run validate`, and open a PR against `main`.

## License

No license has been specified for this project yet.
