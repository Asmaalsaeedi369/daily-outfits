# Daily Outfits: Build Plan (PLAN.md)

Read this with [docs/PRD.md](PRD.md). The PRD says **what** we build. This plan says **how** and **in what order**.

---

## 1. How the pieces fit

| Part | Tool | What it does |
|---|---|---|
| Phone app (iPhone and Android) | **Expo** (React Native), **Expo Router** for screens | Main app. Daily use. |
| Website | **Next.js** (App Router) | Same features for a computer. Public share page. Privacy and terms pages. |
| Shared UI | **packages/ui** (React Native components, rendered on web with `react-native-web`) | Buttons, cards, inputs, and whole shared screens. Written once. |
| Shared logic | **packages/core** (TypeScript) | Outfit rules, day-plan keyword matcher, data types, validation (zod), text strings (en, ar), date and time helpers. No UI code here. |
| Design tokens | **packages/core/tokens** | Colours, spacing, font sizes. Used by both apps. |
| Server state | **TanStack Query** | Loading, caching and refresh of data from Supabase. |
| UI state | **Zustand** | Small local state: selected day type, swap counter, filters. |
| Forms | **react-hook-form** + **zod** | Same zod schemas on phone, web and server. |
| Login, database, storage | **Supabase** (Auth, Postgres, Storage, Row Level Security) | Stores users, wardrobe, outfits and photos. Photos are private. |
| Server functions | **Supabase Edge Functions** | Weather proxy with cache, account deletion, share page data. |
| Weather | **Open-Meteo** (free, no key) through the Edge Function | Forecast and city lookup. |
| Notifications | **expo-notifications** (local, on the phone) | Daily reminder. No server needed. |
| Tests | **Vitest** (core), **Supabase test scripts** (security), **Maestro** (phone), **Playwright** (web) | Checks at each level. |
| Build and release | **EAS Build and EAS Submit** (phone), **Vercel** (web) | Builds and store uploads. |
| Repo | **pnpm workspaces** + **Turborepo** | One repo, shared tools, fast builds. |

### Folder layout

```
Outfits/
  apps/
    mobile/              Expo app (Expo Router screens)
    web/                 Next.js app (App Router pages)
  packages/
    core/                Types, zod schemas, outfit rules, day-plan matcher, i18n, dates
      src/tokens/        Colours, spacing, font sizes
      src/i18n/          en.json, ar.json
    ui/                  Shared components and shared screens (React Native)
  supabase/
    migrations/          SQL files, in order
    functions/           Edge Functions: weather, delete-account, share-page
    seed/                Fake test users and fake photos (no real people)
    tests/               Security tests (can user B read user A's rows?)
  docs/
    PRD.md
    PLAN.md
  CLAUDE.md
  .gitignore
  package.json
  pnpm-workspace.yaml
  turbo.json
```

### Components (shared, reusable)

| Component | Used on | Notes |
|---|---|---|
| `Button`, `IconButton` | All screens | Same props on both platforms. |
| `ItemCard` | Wardrobe, outfit view | Photo, type, status badge. |
| `OutfitCard` | Today, favourites, history, share page | Shows 2 to 4 items. |
| `DayTypeSelector` | Day plan | Four buttons. |
| `WeatherBadge` | Today | Temperature and rain. Shows "last saved" when offline. |
| `EmptyState` | Any empty list | Text and one action. |
| `TextField`, `Select`, `ColourPicker` | Forms | Works with react-hook-form. |
| `AppShell` | Web | Sidebar on desktop, top bar on tablet, bottom tabs on phone. |

---

## 2. Rules for the whole build

| Topic | Rule |
|---|---|
| **Money** | No money in the first version. No prices or payments. |
| **Dates and time zones** | Store all times in UTC. Store the day plan's date as a plain date in the user's city time zone. The city time zone comes from the weather service. |
| **Numbers** | Temperatures in °C. Use Western digits (0-9) in both languages. |
| **Languages** | English (`en`) and Arabic (`ar`). All text comes from `packages/core/src/i18n`. No text typed directly in screens. |
| **Right-to-left** | Arabic sets the layout to right-to-left on phone and web. Test every screen in both. Icons that show direction (arrows) are flipped. |
| **Security** | Row Level Security (RLS) on **every** table. Each user can only read and write their own rows. The service role key is never in the apps. |
| **Photos** | Private storage bucket. The app reads them with short-lived signed URLs. The share page uses a server function that checks the share code. |
| **Share codes** | Random, 22+ characters, stored hashed. Never logged. |
| **Secrets** | Keys only in `.env` files (never committed) and in Supabase and Vercel settings. |
| **Limits** | Item limit (50) and photo limit (3 a day) are enforced **in the database**, not only in the app. Values come from `app_settings`. |
| **Undecided items** | Use **fake stand-ins** until a milestone replaces them: fake weather data (M2 to M9), fake photos (M6), fake sign-in (M3). |
| **Settings table** | Thresholds (12 °C, 28 °C), no-repeat days (4), share expiry (7 days), limits (50, 3) live in `app_settings`, not in code. |
| **Test data** | Two fake users, 20 fake clothing items each, generated placeholder images. Never real photos of people. |
| **Errors** | Show a short, friendly message in the user's language. Log the technical details without personal data. |
| **Accessibility** | Text size follows the phone setting. Buttons at least 44 × 44 points. |
| **Responsive** | Phone (under 768 px), tablet (768 to 1199 px), desktop (1200 px and up). Check each milestone with a phone-size and a desktop-size screen. |

---

## 3. Milestones

Build in this order. Each milestone ends with a **Try it** step and a **Commit**.

### Phase 0: Setup and foundations

- [ ] **M0. Project setup**
  - Create the monorepo with pnpm and Turborepo. Add `apps/mobile` (Expo) and `apps/web` (Next.js).
  - Add TypeScript (strict), ESLint, Prettier, and the `.gitignore` (already done).
  - Add an empty `packages/core` and `packages/ui`.
  - Tables: none.
  - **Try it:** `pnpm dev` starts the phone app (Expo Go) and the website. Both show "Daily Outfits".
  - **Commit:** `chore: set up monorepo with Expo and Next.js`

- [ ] **M1. Languages and design system**
  - Add tokens (colours, spacing, sizes) in `packages/core/src/tokens`.
  - Add `en.json` and `ar.json` and a small `t()` helper.
  - Add right-to-left support on phone and web. Add a language switch in a temporary screen.
  - Build `Button`, `TextField`, `EmptyState` in `packages/ui`.
  - Tables: none.
  - **Try it:** Switch to Arabic. The button text and screen direction flip on phone and web.
  - **Commit:** `feat: add i18n (en, ar), RTL and shared base components`

- [ ] **M2. Core rules with tests (no database yet)**
  - Write pure functions in `packages/core/src/outfit`:
    - `chooseOutfit(wardrobe, weather, dayType, history, favourites)`: applies the rule order from the PRD (weather, plan, no repeats in 4 days, favourites).
    - `needsCoat`, `needsUmbrella`, `isHot`: weather rules with thresholds from settings (defaults 12 °C and 28 °C).
    - `matchDayType(note)`: keyword matcher. Returns a day type or `unsure`.
    - `missingItemsMessage(...)`: tells the user what is missing.
  - Use a fake wardrobe and fake weather.
  - Tables: none.
  - **Try it:** `pnpm test` passes. Hard case: cold day with no jacket returns the "No warm jacket" message. The text "meeting at 10 and gym" returns `unsure`.
  - **Commit:** `feat(core): add outfit rules, weather rules and day-plan matcher with tests`

### Phase 1: Accounts and backend

- [ ] **M3. Supabase project, schema and security**
  - Create the Supabase project (dev and production are separate projects).
  - Add migrations for all 12 tables (see section 4). Add RLS policies and a test for each table.
  - Add the private storage bucket `clothing-photos`.
  - Add `app_settings` with the default values.
  - Use a **fake sign-in** (a test user from the seed) until M4.
  - Tables: all 12 (see section 4).
  - **Try it:** Seed the data. Run the security tests: user B cannot read or change user A's rows or photos.
  - **Commit:** `feat(db): add schema, RLS policies and storage bucket`

- [ ] **M4. Sign in (email, Google, Apple)**
  - Add email sign-in (one-time code by email), Google sign-in, and Apple sign-in on phone and web.
  - Create the `profiles` row when a user signs up.
  - Replace the fake sign-in from M3.
  - **Blocked by:** Apple Developer account (for the Apple part), and the minimum age decision (for the sign-up form). See section 5.
  - Tables: `profiles`.
  - **Try it:** Sign up with a new email on the phone. Sign out. Sign in again. A second account cannot see the first account's profile.
  - **Commit:** `feat(auth): add email, Google and Apple sign-in`

- [ ] **M5. Onboarding and settings**
  - Onboarding: language, city (typed for now), reminder time. Skippable.
  - Settings screen: change city, language, and reminder time.
  - Tables: `profiles` (updated).
  - **Try it:** Set Arabic and a city. Close and reopen the app. The values stay.
  - **Commit:** `feat(onboarding): add language, city and reminder settings`

### Phase 2: Wardrobe

- [ ] **M6. Wardrobe list, add, edit and delete (no photos yet)**
  - List items with filter by type and status.
  - Add, edit and delete an item: type and colour. Use a fake placeholder photo.
  - Enforce the 50-item limit in the database (trigger).
  - Tables: `clothing_items`.
  - **Try it:** Add 50 items. The 51st is refused with a clear message in both languages.
  - **Commit:** `feat(wardrobe): add item list, form and item limit`

- [ ] **M7. Photos: pick, crop and upload**
  - Phone: pick from the gallery, crop, upload to the private bucket. Website: upload and crop in the browser.
  - Store the photo path. Show photos with short-lived signed URLs.
  - Enforce the 3-uploads-a-day limit in the database, using `photo_uploads`.
  - Tables: `photo_uploads` (new), `clothing_items` (photo path).
  - **Try it:** Upload 3 photos today. A fourth is refused. Check the photo is not public: a signed URL expires after 10 minutes.
  - **Commit:** `feat(photos): add crop, private upload and daily upload limit`

- [ ] **M8. Clean and dirty status, wear counts**
  - "Mark worn" makes an item dirty. "Mark clean" makes it clean.
  - Show times worn and last worn date.
  - Dirty items are excluded from suggestions (checked in `chooseOutfit`).
  - Tables: `clothing_items` (status, times_worn, last_worn_at).
  - **Try it:** Mark an item worn. It shows as dirty. Mark it clean. It returns.
  - **Commit:** `feat(wardrobe): add dirty and clean status and wear counts`

### Phase 3: Day plan and weather

- [ ] **M9. Day plan (buttons and typed note)**
  - Four buttons: Work, Gym, Event, Day off. Plus a text box.
  - The text box uses `matchDayType` from M2. If `unsure`, show the buttons.
  - No plan set means **Normal day**.
  - Plans reset at midnight in the city time zone.
  - Tables: `day_plans`.
  - **Try it:** Type "meeting at 10". It sets Work. Type "gym and meeting". It asks you to choose. Tomorrow, the plan is empty again.
  - **Commit:** `feat(plan): add day plan with keyword matching`

- [ ] **M10. Weather service and cache**
  - Edge Function `weather` calls Open-Meteo for the forecast and city search. It caches results for 3 hours.
  - City search by name. The city keeps its time zone.
  - If the service fails, show the last saved forecast with a "last updated" note.
  - Replace the fake weather from M2.
  - Tables: `weather_cache`, `profiles` (city, time zone).
  - **Blocked by:** check that the free weather terms allow a public app (see section 5).
  - **Try it:** Set a real city. Today's low, high and rain appear. Turn off the internet. The last saved forecast still shows with the note.
  - **Commit:** `feat(weather): add forecast with 3-hour cache and city search`

### Phase 4: The outfit experience

- [ ] **M11. Today screen: suggestion, swap and "I'm wearing this"**
  - Build today's outfit with `chooseOutfit` using the real wardrobe, weather and day plan.
  - Save the day's outfit in `daily_suggestions`, so it does not change when reopened.
  - **Swap** shows the next best outfit (keeps the list of tried outfits for today).
  - **I'm wearing this** saves the outfit in `wear_logs` and marks the items dirty.
  - If the wardrobe cannot make a good outfit, show `missingItemsMessage`.
  - Tables: `daily_suggestions`, `wear_logs`, `outfits`, `outfit_items`.
  - **Try it:** Open Today. Tap Swap twice. Tap I'm wearing this. The items show as dirty and are gone from tomorrow's choice. Hard case: a cold day with no jacket shows the message, not a bad outfit.
  - **Commit:** `feat(today): add daily outfit with swap and wear logging`

- [ ] **M12. Favourites and history**
  - Star or unstar an outfit (favourites win ties in `chooseOutfit`).
  - History: last 30 days with date, outfit and weather.
  - Tables: `outfits` (is_favourite).
  - **Try it:** Star an outfit. It appears in Favourites. It appears in History after you wear it.
  - **Commit:** `feat(outfits): add favourites and 30-day history`

### Phase 5: Sharing and reminders

- [ ] **M13. Share one outfit by link**
  - Create a share link for one outfit. Set expiry (7 days) and revoke.
  - Edge Function `share-page` returns only the outfit photos and names if the code is valid and not expired.
  - Public page on the website: `/s/[code]`. Read-only. No login.
  - Tables: `share_links`.
  - **Try it:** Create a link. Open it in a private window: it works. Revoke it: it shows "not available". Set the expiry to the past (test) and open it: it is not available.
  - **Commit:** `feat(share): add expiring read-only outfit links`

- [ ] **M14. Daily reminder**
  - Local notification at the reminder time (default 07:00), saying the outfit is ready.
  - Ask for notification permission at the right time (after the user sees the first outfit), not at launch.
  - Tables: `profiles` (reminder time).
  - **Try it:** Set the reminder to two minutes from now. The notification appears. Turn it off. It does not appear.
  - **Commit:** `feat(reminder): add daily outfit notification`

### Phase 6: Website and responsive layout

- [ ] **M15. Website screens and responsive layout**
  - Website screens: sign in, Today, Wardrobe, Day plan, History, Favourites, Settings.
  - Use the shared screens from `packages/ui`. Use `AppShell` (sidebar on desktop, bottom tabs on phone).
  - Check each screen at phone, tablet and desktop sizes, in English and Arabic.
  - Tables: none new.
  - **Try it:** Resize the browser from 390 px to 1440 px. No overlap or cut-off text. Switch to Arabic at each size.
  - **Commit:** `feat(web): add website screens and responsive shell`

### Phase 7: Privacy, deletion and admin

- [ ] **M16. Account deletion**
  - Edge Function `delete-account`: deletes the user's photos from storage, all their rows, share links, and the sign-in account.
  - In the app: Settings, Delete account, with a clear warning and a confirm step.
  - **Try it:** Create a test account with 3 photos and 1 share link. Delete it. Check storage and tables: nothing is left for that user. Sign-in fails.
  - **Commit:** `feat(privacy): add full account deletion`

- [ ] **M17. Privacy policy, terms and store data forms**
  - Privacy policy and terms pages on the website (English and Arabic).
  - Fill in the store privacy forms (what data, why, how to delete).
  - Add a support email in the app.
  - **Blocked by:** country decision, privacy policy review, Arabic review, support email (section 5).
  - **Try it:** Open both pages in both languages. Check that the in-app links open them.
  - **Commit:** `docs(privacy): add privacy policy, terms and support link`

- [ ] **M18. Admin view**
  - A simple admin page (only for admin accounts): total users, daily active users, uploads per day, deletion requests. No photos, no personal notes.
  - Edit the limits in `app_settings` (items, photos a day, no-repeat days, share expiry).
  - Tables: `app_settings`, `admin_users` (new: lists who is admin).
  - **Try it:** Change the photo limit to 5 in admin. A user can now upload a 5th photo the same day.
  - **Commit:** `feat(admin): add usage view and editable limits`

### Phase 8: Quality and launch

- [ ] **M19. Automated tests and error reports**
  - Unit tests for core (from M2) and for every edge function.
  - Security tests for every table (from M3).
  - End-to-end tests: Maestro for the phone (sign in, add item, Today, Swap), Playwright for the website (the same flow).
  - Error reporting (Sentry) with no personal data.
  - **Try it:** `pnpm test` and the e2e suite pass on a clean clone.
  - **Commit:** `test: add unit, security and end-to-end tests with error reporting`

- [ ] **M20. Closed beta build**
  - EAS builds for iPhone (TestFlight) and Android (Google Play internal testing).
  - Vercel deploy for the website (staging first, then production).
  - Use the production Supabase project. Keep dev data separate.
  - **Blocked by:** Apple Developer account and Google Play account (section 5).
  - **Try it:** Install from TestFlight and the Play internal track on a real phone. Sign in, add 3 items, get an outfit.
  - **Commit:** `chore(release): set up EAS builds and staging deploy`

- [ ] **M21. Pilot with 10 to 20 testers**
  - Invite testers. Collect feedback with an in-app form.
  - Track the success measures from the PRD (time to first outfit, keep rate, sign-ups, crashes).
  - Fix the top 3 problems before public launch.
  - Tables: none new.
  - **Try it:** A tester completes the checklist: sign up, add 5 items, set a plan, get an outfit, swap, wear, share, delete account.
  - **Commit:** `fix: pilot feedback fixes`

---

## 4. Tables

Shared columns and units (apply to every table unless noted):
- `id` (uuid, primary key), `created_at`, `updated_at` (UTC timestamps).
- `user_id` (uuid, links to the user) on every private table. RLS uses it.
- Dates (no time) are stored in the user's city time zone.
- Temperatures are in °C.

### Group A: Users and settings

| Table | What it stores | Key columns |
|---|---|---|
| `profiles` | One row per user: language, city, reminder time | `user_id`, `language` (en or ar), `city_name`, `latitude`, `longitude`, `time_zone`, `reminder_time`, `age_confirmed` |
| `app_settings` | Editable values for all users (one row) | `max_items` (50), `max_photos_per_day` (3), `cold_below_c` (12), `hot_above_c` (28), `no_repeat_days` (4), `share_expiry_days` (7) |

### Group B: Wardrobe

| Table | What it stores | Key columns |
|---|---|---|
| `clothing_items` | Each clothing item | `user_id`, `type` (top, bottom, dress, jacket, shoes, accessory), `colour` (one of 12), `photo_path`, `status` (clean or dirty), `times_worn`, `last_worn_at` |
| `photo_uploads` | One row per upload, for the daily limit | `user_id`, `uploaded_at`, `item_id` |

### Group C: Outfits and history

| Table | What it stores | Key columns |
|---|---|---|
| `outfits` | A saved outfit (2 to 4 items) | `user_id`, `is_favourite` |
| `outfit_items` | Which items are in an outfit | `outfit_id`, `item_id` |
| `daily_suggestions` | Today's suggestion, saved so it does not change | `user_id`, `date`, `outfit_id`, `swap_count`, `tried_outfit_ids` |
| `wear_logs` | What the user wore each day (for history and no-repeat) | `user_id`, `date`, `outfit_id`, `day_type`, `weather_summary` |

### Group D: Day and weather

| Table | What it stores | Key columns |
|---|---|---|
| `day_plans` | The plan for one day | `user_id`, `date`, `day_type` (work, gym, event, day_off, normal), `note_text` |
| `weather_cache` | Forecast for a city and day (shared, no user data) | `city_key`, `date`, `low_c`, `high_c`, `rain_likely`, `fetched_at` |

### Group E: Sharing

| Table | What it stores | Key columns |
|---|---|---|
| `share_links` | Share links for one outfit | `user_id`, `outfit_id`, `code_hash`, `expires_at`, `revoked_at` |

### Group F: Admin

| Table | What it stores | Key columns |
|---|---|---|
| `admin_users` | Who can open the admin page | `user_id` |

**Total: 12 tables** (`profiles`, `app_settings`, `clothing_items`, `photo_uploads`, `outfits`, `outfit_items`, `daily_suggestions`, `wear_logs`, `day_plans`, `weather_cache`, `share_links`, `admin_users`). The schema in M3 creates all 12.

Storage: one private bucket, `clothing-photos`. Files are named `user_id/item_id.jpg`.

---

## 5. Decisions needed before certain milestones

| Decision | From the PRD (open question) | Blocks | Default if you do not decide |
|---|---|---|---|
| Who pays the Apple Developer account (yearly) | Money | M4 (Apple sign-in), M20 | You pay. Ask before M4. |
| Who pays the Google Play account (one-time) | Money | M20 | You pay. |
| Which countries at launch | Safety and trust | M17 (privacy text) | One country, chosen first. |
| Minimum age | Safety and trust | M4 (sign-up form) | 13, or the store minimum. |
| Weather service terms for a public app | Product | M10 | Open-Meteo. Check the terms before M10. |
| Privacy policy and terms reviewer | Safety and trust | M17 | Template drafted. Lawyer review before M20. |
| Arabic native review | Product | M17 | Modern Standard Arabic, checked by a native speaker. |
| Support email | Launch | M17 | To be set. Needed before M20. |
| Thresholds (12 °C, 28 °C, rain) and no-repeat days (4) | Product | M2 (defaults used) | Values in `app_settings`. Change them any time. |
| Closed beta group | Launch | M21 | 10 to 20 testers. |

## 6. Assumptions I made

- One developer builds this, with help from the planning docs and CLAUDE.md.
- The first version has no money, no ads, and no paid plan.
- Expo and Next.js use their latest stable versions when we start.
- Shared screens use React Native components. The website renders them with `react-native-web`. If this causes problems in M15, we fall back to separate website screens that use the same logic from `packages/core`.
- Free tiers of Supabase, Open-Meteo, Sentry and Vercel are enough for the pilot.
- Notifications are local (on the phone). No push server is needed in the first version.
