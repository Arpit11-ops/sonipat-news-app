# Sonipat News App Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an Android-first React Native news app for Sonipat News with guest reading, Firebase-backed user features, WordPress-powered content, push notifications, bookmarks, and native article sharing.

**Architecture:** The app is an Expo-based React Native client that reads content from the public WordPress REST API and uses Firebase for mobile-only identity and user data. Content and user systems stay decoupled so WordPress remains the CMS while Firebase handles auth, bookmarks, alert preferences, and notification delivery.

**Tech Stack:** React Native, Expo, TypeScript, Expo Router, TanStack Query, Zustand, Firebase Auth, Firestore, Firebase Cloud Messaging, FlashList, React Native Reanimated, react-native-render-html, NativeWind or custom theme layer, Jest, React Native Testing Library

---

### Task 1: Scaffold The React Native App

**Files:**
- Create: `package.json`
- Create: `app/`
- Create: `src/`
- Create: `babel.config.js`
- Create: `tsconfig.json`
- Create: `app.json`
- Create: `metro.config.js`
- Create: `.env.example`

**Step 1: Create the Expo TypeScript app shell**

Run: `npx create-expo-app@latest . --template`
Expected: Expo app scaffold created in the workspace

**Step 2: Install baseline app dependencies**

Run: `npx expo install expo-router react-native-safe-area-context react-native-screens react-native-gesture-handler react-native-reanimated expo-linking expo-constants expo-font expo-notifications expo-device expo-sharing`
Expected: Navigation, notifications, and native sharing dependencies installed

**Step 3: Install product dependencies**

Run: `npm install @tanstack/react-query zustand firebase react-native-render-html @shopify/flash-list lucide-react-native`
Expected: API, state, Firebase, rendering, list, and icon packages installed

**Step 4: Verify the app starts**

Run: `npx expo start --clear`
Expected: Metro starts without config errors

**Step 5: Commit**

```bash
git add .
git commit -m "chore: scaffold expo app"
```

### Task 2: Set Up Project Structure

**Files:**
- Create: `src/api/`
- Create: `src/components/`
- Create: `src/features/`
- Create: `src/lib/`
- Create: `src/store/`
- Create: `src/theme/`
- Create: `src/types/`
- Create: `src/utils/`
- Create: `app/_layout.tsx`
- Create: `app/(tabs)/_layout.tsx`

**Step 1: Write the directory structure**

Create folders for feature modules:
- `src/features/home`
- `src/features/article`
- `src/features/search`
- `src/features/bookmarks`
- `src/features/notifications`
- `src/features/profile`
- `src/features/auth`

**Step 2: Add route shells**

Create route files:
- `app/index.tsx`
- `app/article/[slug].tsx`
- `app/(tabs)/home.tsx`
- `app/(tabs)/explore.tsx`
- `app/(tabs)/bookmarks.tsx`
- `app/(tabs)/notifications.tsx`
- `app/(tabs)/profile.tsx`

**Step 3: Add app provider shell**

Create provider wrappers for:
- QueryClientProvider
- Firebase bootstrap
- SafeAreaProvider

**Step 4: Run the app**

Run: `npx expo start --clear`
Expected: App boots into route placeholders

**Step 5: Commit**

```bash
git add app src
git commit -m "chore: add app structure and routes"
```

### Task 3: Define The Design System

**Files:**
- Create: `src/theme/colors.ts`
- Create: `src/theme/spacing.ts`
- Create: `src/theme/typography.ts`
- Create: `src/theme/index.ts`
- Create: `src/components/ui/Screen.tsx`
- Create: `src/components/ui/Text.tsx`
- Create: `src/components/ui/IconButton.tsx`
- Create: `src/components/ui/Chip.tsx`
- Create: `src/components/ui/Skeleton.tsx`

**Step 1: Write the failing component tests**

Create: `src/components/ui/__tests__/Text.test.tsx`

Test goals:
- renders headline and body variants
- applies readable default colors

**Step 2: Run the test to verify it fails**

Run: `npm test -- Text.test.tsx`
Expected: FAIL because theme components do not exist yet

**Step 3: Implement minimal theme primitives**

Add:
- editorial color tokens
- typography scale
- spacing scale
- base UI wrappers

**Step 4: Run the test to verify it passes**

Run: `npm test -- Text.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/theme src/components/ui
git commit -m "feat: add editorial design system primitives"
```

### Task 4: Model WordPress Data Types And API Client

**Files:**
- Create: `src/types/wordpress.ts`
- Create: `src/api/wordpress/client.ts`
- Create: `src/api/wordpress/mappers.ts`
- Create: `src/api/wordpress/endpoints.ts`
- Create: `src/api/wordpress/__tests__/mappers.test.ts`

**Step 1: Write the failing mapper test**

Test a sample `wp/v2/posts?_embed=1` payload and assert mapped fields:
- `id`
- `slug`
- `title`
- `excerpt`
- `contentHtml`
- `featuredImageUrl`
- `categoryIds`
- `publishedAt`
- `link`

**Step 2: Run the test to verify it fails**

Run: `npm test -- mappers.test.ts`
Expected: FAIL because mapper code is missing

**Step 3: Implement the WordPress client and mappers**

Handle:
- posts list
- post by slug
- categories
- search
- embedded media fallbacks

**Step 4: Run the test to verify it passes**

Run: `npm test -- mappers.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/types src/api/wordpress
git commit -m "feat: add wordpress api client and mappers"
```

### Task 5: Add Query Layer And Feed Hooks

**Files:**
- Create: `src/lib/queryClient.ts`
- Create: `src/features/home/hooks/useHomeFeed.ts`
- Create: `src/features/article/hooks/useArticle.ts`
- Create: `src/features/search/hooks/useSearch.ts`
- Create: `src/features/categories/hooks/useCategories.ts`
- Create: `src/features/home/hooks/__tests__/useHomeFeed.test.ts`

**Step 1: Write the failing hook test**

Test that `useHomeFeed` returns mapped posts from the API client.

**Step 2: Run the test to verify it fails**

Run: `npm test -- useHomeFeed.test.ts`
Expected: FAIL because hook is missing

**Step 3: Implement hooks with TanStack Query**

Set:
- sensible stale times
- retry behavior
- normalized query keys

**Step 4: Run the test to verify it passes**

Run: `npm test -- useHomeFeed.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/lib src/features/home src/features/article src/features/search src/features/categories
git commit -m "feat: add content query hooks"
```

### Task 6: Build Home Feed UI

**Files:**
- Create: `src/features/home/components/HeroStoryCard.tsx`
- Create: `src/features/home/components/HeadlineRow.tsx`
- Create: `src/features/home/components/BreakingNewsStrip.tsx`
- Create: `src/features/home/components/CategoryRail.tsx`
- Modify: `app/(tabs)/home.tsx`
- Create: `src/features/home/components/__tests__/HeroStoryCard.test.tsx`

**Step 1: Write the failing component test**

Test that the hero card renders title, image fallback, and tap behavior.

**Step 2: Run the test to verify it fails**

Run: `npm test -- HeroStoryCard.test.tsx`
Expected: FAIL because component is missing

**Step 3: Implement the home screen and story cards**

Include:
- hero story at top
- breaking strip
- category chips
- headline rows
- skeleton loading state

**Step 4: Run the test to verify it passes**

Run: `npm test -- HeroStoryCard.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add app/(tabs)/home.tsx src/features/home
git commit -m "feat: build premium home feed"
```

### Task 7: Build Article Detail Screen With Native Share

**Files:**
- Create: `src/features/article/components/ArticleHeader.tsx`
- Create: `src/features/article/components/ArticleBody.tsx`
- Create: `src/features/article/components/ArticleActions.tsx`
- Create: `src/features/article/utils/shareArticle.ts`
- Modify: `app/article/[slug].tsx`
- Create: `src/features/article/__tests__/shareArticle.test.ts`

**Step 1: Write the failing share utility test**

Test that `shareArticle` builds a native share payload using:
- article title
- article canonical URL

**Step 2: Run the test to verify it fails**

Run: `npm test -- shareArticle.test.ts`
Expected: FAIL because the share utility is missing

**Step 3: Implement the article screen and share action**

Include:
- hero image
- metadata row
- rendered HTML body
- bookmark icon
- native share icon
- related stories section

**Step 4: Run the test to verify it passes**

Run: `npm test -- shareArticle.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add app/article/[slug].tsx src/features/article
git commit -m "feat: add article detail with native sharing"
```

### Task 8: Add Search And Category Browsing

**Files:**
- Modify: `app/(tabs)/explore.tsx`
- Create: `src/features/search/components/SearchBar.tsx`
- Create: `src/features/search/components/SearchResultsList.tsx`
- Create: `src/features/categories/components/CategorySection.tsx`
- Create: `src/features/search/__tests__/SearchResultsList.test.tsx`

**Step 1: Write the failing test**

Test that the search results list renders article titles from mapped data.

**Step 2: Run the test to verify it fails**

Run: `npm test -- SearchResultsList.test.tsx`
Expected: FAIL because search UI is missing

**Step 3: Implement explore, search, and categories**

Include:
- search input
- debounce
- recent/trending placeholder state
- category browsing

**Step 4: Run the test to verify it passes**

Run: `npm test -- SearchResultsList.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add app/(tabs)/explore.tsx src/features/search src/features/categories
git commit -m "feat: add explore search and category browsing"
```

### Task 9: Configure Firebase

**Files:**
- Create: `src/lib/firebase/config.ts`
- Create: `src/lib/firebase/auth.ts`
- Create: `src/lib/firebase/firestore.ts`
- Create: `src/lib/firebase/notifications.ts`
- Modify: `.env.example`

**Step 1: Write a failing bootstrap test**

Create a small test that verifies Firebase config validation rejects missing keys.

**Step 2: Run the test to verify it fails**

Run: `npm test -- firebase`
Expected: FAIL because config validation is missing

**Step 3: Implement Firebase initialization**

Support:
- auth
- Firestore
- notifications bootstrap
- env-based config validation

**Step 4: Run the test to verify it passes**

Run: `npm test -- firebase`
Expected: PASS

**Step 5: Commit**

```bash
git add src/lib/firebase .env.example
git commit -m "feat: add firebase bootstrap"
```

### Task 10: Add Auth Gate And Profile Flow

**Files:**
- Create: `src/features/auth/components/AuthRequiredSheet.tsx`
- Create: `src/features/auth/screens/AuthScreen.tsx`
- Create: `src/features/auth/store/useAuthStore.ts`
- Modify: `app/(tabs)/profile.tsx`
- Create: `src/features/auth/__tests__/AuthRequiredSheet.test.tsx`

**Step 1: Write the failing test**

Test that the auth-required sheet appears when an unauthenticated action is requested.

**Step 2: Run the test to verify it fails**

Run: `npm test -- AuthRequiredSheet.test.tsx`
Expected: FAIL because auth gate UI is missing

**Step 3: Implement Firebase auth flow**

Provide:
- guest state
- sign-in entry
- sign-out action
- auth gate sheet for restricted actions

**Step 4: Run the test to verify it passes**

Run: `npm test -- AuthRequiredSheet.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/features/auth app/(tabs)/profile.tsx
git commit -m "feat: add auth gate and profile flow"
```

### Task 11: Add Bookmarking

**Files:**
- Create: `src/features/bookmarks/api/bookmarks.ts`
- Create: `src/features/bookmarks/hooks/useBookmarks.ts`
- Create: `src/features/bookmarks/components/SavedStoryCard.tsx`
- Modify: `app/(tabs)/bookmarks.tsx`
- Modify: `src/features/article/components/ArticleActions.tsx`
- Create: `src/features/bookmarks/__tests__/bookmarks.test.ts`

**Step 1: Write the failing test**

Test bookmark add and remove behavior for a logged-in user.

**Step 2: Run the test to verify it fails**

Run: `npm test -- bookmarks.test.ts`
Expected: FAIL because bookmark storage is missing

**Step 3: Implement Firestore-backed bookmarks**

Handle:
- add bookmark
- remove bookmark
- list bookmarks
- guest auth prompt when bookmark is tapped

**Step 4: Run the test to verify it passes**

Run: `npm test -- bookmarks.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/features/bookmarks src/features/article/components/ArticleActions.tsx app/(tabs)/bookmarks.tsx
git commit -m "feat: add bookmark flow"
```

### Task 12: Add Push Notification Preferences And Inbox

**Files:**
- Create: `src/features/notifications/api/preferences.ts`
- Create: `src/features/notifications/hooks/useNotificationPreferences.ts`
- Create: `src/features/notifications/components/NotificationCard.tsx`
- Modify: `app/(tabs)/notifications.tsx`
- Modify: `app/(tabs)/profile.tsx`
- Create: `src/features/notifications/__tests__/preferences.test.ts`

**Step 1: Write the failing test**

Test saving selected category preferences for a signed-in user.

**Step 2: Run the test to verify it fails**

Run: `npm test -- preferences.test.ts`
Expected: FAIL because preference storage is missing

**Step 3: Implement notifications preferences and inbox**

Include:
- FCM token registration
- category preference storage
- guest auth prompt for settings
- inbox list shell

**Step 4: Run the test to verify it passes**

Run: `npm test -- preferences.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/features/notifications app/(tabs)/notifications.tsx app/(tabs)/profile.tsx
git commit -m "feat: add notifications preferences and inbox"
```

### Task 13: Add Offline Cache And Empty States

**Files:**
- Create: `src/lib/cache/`
- Create: `src/components/ui/EmptyStatePanel.tsx`
- Modify: `src/features/home/hooks/useHomeFeed.ts`
- Modify: `src/features/article/hooks/useArticle.ts`
- Create: `src/lib/cache/__tests__/cache.test.ts`

**Step 1: Write the failing cache test**

Test that recent content can be read from cache after a simulated network failure.

**Step 2: Run the test to verify it fails**

Run: `npm test -- cache.test.ts`
Expected: FAIL because cache logic is missing

**Step 3: Implement cache fallback**

Support:
- recent feed cache
- recent article cache
- empty states
- image fallback states

**Step 4: Run the test to verify it passes**

Run: `npm test -- cache.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/lib/cache src/components/ui/EmptyStatePanel.tsx src/features/home/hooks/useHomeFeed.ts src/features/article/hooks/useArticle.ts
git commit -m "feat: add offline cache and resilient states"
```

### Task 14: Wire Deep Links And Notification Opens

**Files:**
- Modify: `app/_layout.tsx`
- Create: `src/lib/navigation/linking.ts`
- Create: `src/features/notifications/__tests__/deepLink.test.ts`

**Step 1: Write the failing test**

Test that an article notification payload resolves to the article route.

**Step 2: Run the test to verify it fails**

Run: `npm test -- deepLink.test.ts`
Expected: FAIL because linking logic is missing

**Step 3: Implement deep-link handling**

Handle:
- article route parsing
- notification tap opens
- app cold start navigation

**Step 4: Run the test to verify it passes**

Run: `npm test -- deepLink.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add app/_layout.tsx src/lib/navigation src/features/notifications/__tests__/deepLink.test.ts
git commit -m "feat: add notification deep linking"
```

### Task 15: Add End-To-End UI Verification

**Files:**
- Create: `docs/testing/manual-test-checklist.md`
- Create: `README.md`

**Step 1: Document manual test coverage**

Include:
- guest browsing
- article share
- bookmark auth gate
- login
- save bookmark
- change alert settings
- notification open
- offline browsing

**Step 2: Run automated test suite**

Run: `npm test`
Expected: PASS

**Step 3: Run Expo app for device validation**

Run: `npx expo start`
Expected: App is ready for Android emulator or device testing

**Step 4: Verify Android flows manually**

Expected:
- home renders cleanly
- article sharing opens native share sheet
- guest actions prompt auth correctly
- bookmarks persist after login

**Step 5: Commit**

```bash
git add docs/testing/manual-test-checklist.md README.md
git commit -m "docs: add testing and setup guidance"
```

## Environment Inputs Required

Before implementation, collect:

- WordPress base URL
- Firebase project config
- Auth providers to enable in Firebase
- Firestore rules for user-owned bookmarks and preferences
- FCM Android setup values

## Notes For Execution

- Keep the app Android-first, but avoid Android-only abstractions unless required
- Keep guest reading fully functional without Firebase login
- Treat article sharing as a first-class v1 behavior
- Prefer small focused commits after each task
- Do not add features beyond approved scope unless explicitly requested

## Constraint Note

This workspace is not currently a Git repository, so commit commands in this plan are intended for use after Git is initialized or the work is moved into a repository.
