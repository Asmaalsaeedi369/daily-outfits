# Daily Outfits

A daily outfit app: each morning it suggests one outfit from your clothes, based on weather, your day plan, clean clothes and variety.

- Product: [docs/PRD.md](docs/PRD.md)
- Build plan and milestones: [docs/PLAN.md](docs/PLAN.md)

## Stack and folders

- Phone: Expo + Expo Router (`apps/mobile`)
- Website: Next.js App Router (`apps/web`)
- Shared screens and components: `packages/ui` (React Native, react-native-web on web)
- Shared rules, types, zod schemas, i18n (en, ar), tokens: `packages/core`
- Backend: Supabase (Postgres, Auth, Storage, RLS, Edge Functions in `supabase/`)
- State: TanStack Query (server data), Zustand (UI state)
- Monorepo: pnpm workspaces + Turborepo

## How to work

1. One milestone at a time, from docs/PLAN.md.
2. Plan before you build, and get the user's OK.
3. After each milestone: run its "Try it" step, explain the changes in simple words, commit and push, and tick it in PLAN.md.
4. Never change docs/PRD.md without asking the user.

## Rules from the plan

1. Every table has Row Level Security. Users only read and write their own rows. Test it in `supabase/tests`.
2. The Supabase service role key and any secret never go into the apps or into git. Use `.env` files (ignored) and host settings.
3. All text comes from `packages/core/src/i18n` (en and ar). Test every screen in both. Arabic is right-to-left.
4. Store times in UTC. Store plan dates in the user's city time zone. Temperatures are in °C.
5. Limits (items, photos a day, thresholds, share expiry) are read from `app_settings`, and enforced in the database.
6. Clothing photos are private. Use signed URLs. Never log share codes.

## Where the project lives

Keep this folder outside OneDrive (it is at `C:\Users\alsae\dev\Outfits`). OneDrive marks synced files and the Expo dev server then crashes with `EINVAL ... readlink`.
