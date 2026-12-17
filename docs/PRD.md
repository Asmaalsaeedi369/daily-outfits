# Daily Outfits: Product Requirements (PRD)

## 1. Problem

Every morning you need to choose what to wear for work. You wake up late, so you have little time. You may not remember what is clean, what the weather will be, or what you wore last week.

| Who | What goes wrong today |
|---|---|
| You (the user) | You are late and pick the first thing you see. You wear the same few outfits. You forget about the weather or your plan for the day. |
| Other people with the same problem | Same rush. They need a quick answer, not a long list of clothes to scroll. |

The app gives you **one good outfit in a few seconds**, based on the weather, your day, what is clean, and variety.

---

## 2. Users

| User type | Who they are | Main need |
|---|---|---|
| **Member** | Anyone who signs up on the phone or the website. Usually a person in a hurry in the morning. | A good outfit fast, with little setup. |
| **Admin** | The team that runs the app. | See problems, handle deletion requests, and watch usage and costs. |

**Not included in this version:**
- Children (under the minimum age set by the app stores; see Open questions).
- Shops or brands that want to sell clothes.
- Stylists who manage clients' wardrobes.
- People who want a social network or a public feed.

---

## 3. What each user can do

**Member**
- Sign up and sign in with email, Google, or Apple.
- Add clothing items with a photo, type, and colour.
- Edit or delete their own items.
- Mark items as worn (dirty) or washed (clean).
- Set a city for the weather.
- Set today's day plan with a tap or a short typed note.
- See one suggested outfit for today, swap it, and save it as worn.
- Star favourite outfits.
- Share one outfit with a link (no login needed to view it).
- Choose English or Arabic.
- Turn the daily reminder on or off and choose its time.
- Delete their account and all their data.

**Admin**
- See total users, daily active users, and upload counts (no personal photos).
- Delete an account on request if the member cannot do it in the app.
- Change the free limits (items and photos per day).
- Read error reports from the app.

---

## 4. Features

### First version

**A. Accounts and settings**
- Sign up and sign in with **email**, **Google**, or **Apple**. (Apple is required by the iPhone store when Google sign-in is offered.)
- Onboarding: language, city, and the first 3 clothing items. Users can skip the rest and add items later.
- Settings: city, language, daily reminder time, privacy policy, and **Delete account**.

**B. Wardrobe**
- Add an item: take or choose a photo, **crop it**, pick a **type** (top, bottom, dress, jacket or coat, shoes, accessory), and pick a **colour** from a fixed list of 12 colours.
- Limit: **50 items** per user (free plan).
- Limit: **3 photo uploads per day** per user (free plan).
- Filter the list by type and by status (clean or dirty).
- Each item shows: times worn, and the last date it was worn.
- Mark an item **dirty** when you wear it. Mark it **clean** when you wash it.
- Dirty items are never suggested.

**C. Day plan**
- Four day types: **Work**, **Gym**, **Event**, **Day off**.
- Set the day plan with one tap, or type a short note (for example "meeting at 10, gym after work").
- Typed notes use **keyword matching** (a fixed word list for each day type, for example "gym", "run", "meeting", "office", "wedding", "party"). If the app is not sure, it shows the four buttons and asks you to pick one.
- If no plan is set, the app uses **Normal day** (default).
- The plan is for one day only. It resets at midnight in your city's time zone.

**D. Weather**
- You set your **city** once. The app does not track your GPS location.
- The app gets today's **low and high temperature** and whether **rain** is likely.
- Weather is cached for **3 hours**. If the weather service fails, the app uses the last saved forecast and says so.
- Simple rules (defaults, to be checked by you):
  - Low below **12 °C**: needs a jacket or coat.
  - Rain likely: needs a coat, and shows an umbrella tip.
  - High above **28 °C**: prefers light fabrics and no jacket.

**E. Outfit suggestion (the core)**
- The app builds an outfit from one top, one bottom (or one dress), shoes, and optional jacket or accessory.
- The app picks by **rule order** (the first rule that matters wins; later rules only break ties):
  1. **Weather** (warm, cold, rain).
  2. **Day plan** (for example, Gym means no formal shoes).
  3. **No repeats**: do not suggest an outfit worn in the **last 4 days** (default).
  4. **Favourites**: a starred outfit wins a tie.
- **Swap** shows the next best outfit. You can swap as many times as you like.
- **I'm wearing this** saves the outfit to history and marks its items as dirty.
- The outfit for today is saved, so it does not change when you reopen the app.
- If the wardrobe has too few items for a good outfit, the app says what is missing (for example "No warm jacket for today's cold"). It does not hide the problem.

**F. Favourites and history**
- Star an outfit to make it a favourite.
- Outfit history: a list of the last 30 days with date, outfit, and weather.

**G. Sharing**
- Share one outfit with a **link**. The link opens a read-only page with the outfit photos. No login is needed to view it.
- Links **expire after 7 days** (default) and can be **revoked** by the owner at any time.
- The link uses a long random code that cannot be guessed.

**H. Daily reminder**
- An optional notification at a time you choose (default **07:00**), saying your outfit for today is ready.

**I. Languages**
- **English** and **Arabic**. Arabic uses a right-to-left layout. All text is kept in language files from the start.

**J. Next.js website (same features)**
- Sign in, wardrobe, day plan, today's outfit, history, favourites, settings, and the public share page.
- Photos can be added from a computer.

### Later versions (not in the first version)
- Automatic removal of the photo background (paid AI service).
- Calendar sync (Google or Apple calendar).
- AI reading of typed plans (better than keywords, but costs money and sends text to a third party).
- Choosing three outfits at once.
- Auto-dirty rule (an item is dirty after X days, no taps needed).
- Multiple wardrobes or family accounts with their own clothes.
- Shopping ideas for missing items.
- Paid plan with more items and photos.
- More languages (French, Spanish, and others).
- Public feed of outfits with reporting and blocking.

---

## 5. Screens

**Phone app (iPhone and Android)**
1. Welcome and sign in (email, Google, Apple).
2. Onboarding: language, city, first items.
3. **Today**: the suggested outfit, today's weather, today's day type, buttons: **Swap**, **I'm wearing this**, **Star**, **Share**.
4. **Set day plan**: four buttons and a text box.
5. **Wardrobe**: grid of items, filter by type and status.
6. **Add item**: photo, crop, type, colour.
7. **Item detail**: photo, times worn, last worn, **Mark dirty** and **Mark clean**, edit, delete.
8. **Favourites** list.
9. **History**: last 30 days.
10. **Settings**: city, language, reminder time, privacy policy, delete account, sign out.
11. **Empty states**: no items yet, no outfit possible (with the missing item), weather unavailable.

**Website (Next.js)**
1. Sign in.
2. **Today** (same as phone).
3. **Wardrobe** (add, edit, filter).
4. **Day plan**.
5. **History** and **Favourites**.
6. **Settings** (same as phone).
7. **Shared outfit page** (public, read-only, no login).
8. **Privacy policy** and **Terms** pages.

---

## 6. Data

| Item | Main fields | Notes |
|---|---|---|
| **User** | id, email, name (optional), language, city (text), reminder time, created at | Email comes from the sign-in provider. City is text only. |
| **Clothing item** | id, user id, photo path, type, colour, status (clean or dirty), times worn, last worn date | One row per item. Photo is in private storage. |
| **Outfit** | id, user id, is favourite, created at | Made of 2 to 4 clothing items. |
| **Outfit item** | outfit id, clothing item id | Join table. |
| **Wear log** | id, user id, date, outfit id, day type, weather summary | Used for history and the no-repeat rule. |
| **Day plan** | user id, date, day type, note text | One row per user per day. |
| **Weather cache** | city, date, low, high, rain chance, saved at | Shared cache. No user data. |
| **Share link** | id, outfit id, random code, expires at, revoked at | The code is secret. |

**Shared columns (for every table):** id, created at, updated at. All times are stored in UTC. Shown in the user's city time zone.

**Sensitive data:**
- **Clothing photos.** Private. Only the owner can see them, except through a share link they created.
- **Email.** Used to sign in. Never shown on share pages.
- **Day plan notes.** They can show private plans (for example a doctor visit). Only the owner can read them.
- **No GPS location is stored.**
- **Share codes.** Treat as passwords. Never put them in logs.
- The app asks users **not to upload photos of other people**. Only clothes.

---

## 7. Out of scope (first version)

- Automatic background removal from photos.
- Calendar sync.
- AI reading of typed plans.
- Public feed, comments, or likes.
- Family or shared wardrobes.
- Shopping suggestions.
- Paid plans, ads, and in-app purchases.
- Laundry automation.
- Choosing a different city for each day.
- Offline editing of the wardrobe. (Today's outfit is saved on the phone so you can see it without internet. Editing needs internet.)
- Any language other than English and Arabic.

---

## 8. Success

| Goal | Measure | Target |
|---|---|---|
| You get dressed fast | Time from opening the app to seeing an outfit | Under 5 seconds (proposed) |
| The suggestions are good | Share of days where the first outfit is kept (no Swap) | 60% or more (proposed) |
| People add their clothes | Items added in the first 7 days (per new user) | 15 or more (proposed) |
| People come back | Share of users active 7 days after sign-up | 30% or more (proposed) |
| The app is stable | Sessions with no crash | 99% or more (proposed) |
| Costs stay low | Monthly cost per active user | Under a set amount you choose (to be set, see Open questions) |

---

## 9. Open questions

**Money**
- Who pays the store fees? Google Play is a one-time fee. The Apple Developer Program is a yearly fee. *(Default: you pay. Confirm.)*
- What is the monthly budget for weather, database and photo storage? *(Default: stay within free tiers, with the per-user limits above.)*

**Safety and trust**
- Which countries will use the app? This sets privacy law (for example GDPR for Europe). *(Default: launch in one country first. To be chosen.)*
- Who writes the **privacy policy** and **terms**? *(Default: a template is drafted; you check it, and a lawyer reviews it before the public launch.)*
- Minimum age. *(Default: 13 or the store minimum. Confirm.)*
- Photos of people. *(Default: the app asks users not to upload them. No face detection in the first version.)*

**Product**
- Weather thresholds (12 °C cold, 28 °C hot, rain rule). *(Default as written above. Confirm.)*
- No-repeat window. *(Default: 4 days. Confirm.)*
- Share link expiry. *(Default: 7 days. Confirm.)*
- Which Arabic? *(Default: Modern Standard Arabic, plus a check by a native speaker.)*
- Weather service. *(Default: a free service with no API key (Open-Meteo). Check that its terms allow a public app.)*
- What happens if a user is offline? *(Default: today's outfit is saved on the phone; wardrobe editing needs internet.)*

**Launch**
- Test first with a small group. *(Default: a closed test with 10 to 20 people using TestFlight (iPhone) and Google Play internal testing (Android).)*
- Support contact (email address in the app). *(Default: to be set.)*
- Launch date. *(Not set.)*

---

## Added by the planner (not asked directly, please check)

1. **Apple sign-in** is added, because the iPhone store requires it when Google sign-in is offered.
2. **Daily reminder** at 07:00 is added to the first version. It fits your problem: you get up late.
3. **Account deletion** removes the account, its photos, and its share links. Target: done within 7 days.
4. **Per-user limits** (50 items, 3 photos a day) protect the free plan.
5. **Rule order** (weather, plan, no repeats, favourites) follows your answer.
6. **Dirty items are never suggested**, so a laundry item does not come back by mistake.
7. **Normal day** is used when no plan is set, so the app always gives an answer.
8. **Admin view** is kept simple: counts and deletion requests only, no personal photos.
9. **Unsure typed plan** shows the four buttons, so the app never guesses wrong without asking.
