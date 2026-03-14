# Sonipat News App Design

**Date:** 2026-03-12

**Goal:** Build a premium Android news app for Sonipat News using the existing WordPress API for content and a separate mobile backend for accounts, bookmarks, and alerts.

## Product Summary

The app is an Android-first React Native application with guest reading as the default mode. Users can browse headlines, categories, search results, and full article pages without creating an account. Authentication is required only for mobile-only features such as bookmarks and notification preferences.

The content source remains `https://sonipatnews.in/wp-json/wp/v2`, which already exposes posts, categories, tags, search, and embedded media. The app should feel like a polished editorial product rather than a WordPress wrapper.

## Architecture

- `WordPress REST API` is the source of truth for editorial content.
- `React Native Android app` is the client experience.
- `Firebase Auth` manages mobile-only user accounts.
- `Cloud Firestore` stores bookmarks, notification preferences, and notification inbox metadata.
- `Firebase Cloud Messaging` delivers push notifications.
- A lightweight sync job or function detects new published WordPress posts and triggers FCM notifications.

## App Principles

- Guest-first reading
- Premium editorial UI
- Hindi-first readability
- Fast headline scanning
- Strong offline tolerance
- Minimal friction for account features

## Approved V1 Scope

- Android app only
- React Native app built with Expo
- Guest home feed
- Category browsing
- Article detail pages
- Search
- Firebase sign in / sign up
- Bookmarks for logged-in users
- Notification preferences for logged-in users
- Push notifications for new posts
- Native Android share action on article pages
- Offline cache for recent content

## Explicitly Out Of Scope For V1

- WordPress account sync
- Comments
- Full recommendation engine
- Editorial publishing from the app
- Complex personalization ranking

## UX Model

### Navigation

Bottom navigation with:

- Home
- Explore
- Bookmarks
- Notifications
- Profile

### Guest Behavior

Guests can:

- read feeds
- open categories
- search
- read full articles
- use native share on article pages

Guests cannot:

- save bookmarks
- manage personalized alerts

When a guest taps bookmark or notification settings, the app presents an auth-required sheet.

### Logged-In Behavior

Logged-in users can:

- bookmark stories
- manage push alert preferences
- review notification inbox state
- manage profile settings

## Screen System

### Home

- Lead story hero
- Breaking news strip
- Category chip rail
- Curated content sections
- Compact headline rows

### Explore

- Search input
- Trending or recent search state
- Category discovery
- Search results list

### Article

- Hero image
- Category and date metadata
- High-readability Hindi typography
- Bookmark action
- Native share action
- Related stories

### Bookmarks

- Saved stories list or grid/list hybrid
- Empty state for signed-in users with no saved posts
- Auth prompt for guests

### Notifications

- Read/unread alert list
- Deep links into stories
- Settings entry for topic preferences

### Profile

- Sign in / sign up entry
- Notification preferences
- Logout

## Visual Direction

The UI should feel like a premium editorial Android product.

- Palette: warm off-white background, charcoal text, deep red accent, muted sand dividers
- Icons: one premium icon set only, preferably Lucide
- Motion: restrained fades and slide transitions
- Layout: strong hierarchy, generous spacing, tactile cards
- Components: custom headline cards, hero stories, chips, notification cards, skeleton loaders

Avoid:

- generic Material-only layout
- WordPress-like blog visuals
- noisy gradients
- inconsistent iconography
- decorative animation overload

## Technical Stack

- React Native
- Expo
- TypeScript
- Expo Router
- TanStack Query
- Zustand
- Firebase Auth
- Firestore
- Firebase Cloud Messaging
- FlashList
- React Native Reanimated
- react-native-render-html
- NativeWind or a small custom theme layer

## Data Flow

### Content

- Fetch posts from WordPress `wp/v2/posts?_embed=1`
- Fetch categories from `wp/v2/categories`
- Fetch search results from `wp/v2/posts?search=...`
- Normalize and cache content in the app

### Bookmarks

- User signs in with Firebase
- App stores bookmarked post ids and metadata in Firestore
- Bookmarks screen reads from Firestore and hydrates story cards from cached or live WordPress content

### Notifications

- User signs in and opts into alerts
- App stores FCM token and category preferences
- Background sync checks for new WordPress posts and sends notifications
- Notification taps deep-link into article detail

### Sharing

- Article page uses native Android share
- Shared payload includes story title and canonical URL
- Sharing is available to guests and logged-in users

## Reliability And Failure Handling

- Cache recent content locally for offline reading
- Show skeleton loading instead of blank states
- Fall back gracefully when images are missing
- Keep guest reading available even when auth fails
- Retry content requests in background
- Do not block article rendering on bookmark or notification services

## Testing Focus

- API mapping correctness for WordPress payloads
- Guest browsing flow
- Auth gate for bookmarks
- Auth gate for notification settings
- Native share invocation from article page
- Notification deep links
- Offline cache behavior
- Hindi typography and long-article readability

## Notes

This workspace is not a Git repository, so the design can be saved locally but not committed from here unless Git is initialized later.
