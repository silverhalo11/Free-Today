# RealMed Pharma — Field Sales Hub

## Overview
Offline-first React Native (Expo) app for RealMed Pharma pharmaceutical field sales representatives.

## Architecture
- **Runtime**: Expo (React Native) — mobile-first, runs on iOS/Android and web
- **Storage**: 100% offline via `@react-native-async-storage/async-storage` — all data stored per-user on device
- **Auth**: Local username/email/password stored in AsyncStorage (no server required)
- **Navigation**: Expo Router (file-based routing)

## Artifacts
| Name | Kind | Path |
|------|------|------|
| API Server | api | `artifacts/api-server/` |
| RealMed Pharma | mobile | `artifacts/realmed-pharma/` |
| Canvas (mockup-sandbox) | design | `artifacts/mockup-sandbox/` |

## App Structure (`artifacts/realmed-pharma/`)

### Screens
- `app/index.tsx` — Auth gate (redirects to login or tabs)
- `app/login.tsx` — Login screen
- `app/register.tsx` — Register screen
- `app/(tabs)/index.tsx` — Dashboard with stats & quick actions
- `app/(tabs)/doctors.tsx` — Doctors list with search
- `app/(tabs)/products.tsx` — Products list with category filter
- `app/(tabs)/visits.tsx` — Visit scheduling (today / all tabs)
- `app/(tabs)/reminders.tsx` — Reminders with pending / all tabs
- `app/doctor/[id].tsx` — Doctor detail (info, orders, visits tabs)
- `app/doctor/new.tsx` — Add new doctor
- `app/doctor/edit/[id].tsx` — Edit doctor
- `app/product/[id].tsx` — Product detail with catalog image
- `app/catalog.tsx` — Full-screen 90-slide product catalog viewer
- `app/orders.tsx` — Orders list with WhatsApp share
- `app/order/new.tsx` — Create new order

### Key Files
- `context/AuthContext.tsx` — Local auth (login, register, logout)
- `context/DataContext.tsx` — CRUD for doctors, products, orders, visits, reminders
- `constants/seedData.ts` — 90+ pre-seeded pharmaceutical products
- `constants/colors.ts` — Theme colors (sky blue primary, amber accent)
- `types/index.ts` — TypeScript interfaces

### Data Storage (AsyncStorage keys)
- `@realmed/users` — All registered users
- `@realmed/currentUser` — Active session
- `@realmed/doctors/{userId}` — Doctors per user
- `@realmed/products/{userId}` — Products per user (auto-seeded on first login)
- `@realmed/orders/{userId}` — Orders per user
- `@realmed/visits/{userId}` — Visits per user
- `@realmed/reminders/{userId}` — Reminders per user
- `@realmed/seeded/{userId}` — Whether products have been seeded

### Product Catalog
- 90 slides from GitHub raw URLs: `https://raw.githubusercontent.com/silverhalo11/realmed-pharma/main/client/public/catalog/slide-{XX}.png`
- Cached using `expo-image` with `cachePolicy="memory-disk"` for offline use after first view

## Theme
- **Primary**: `#0ea5e9` (sky blue)
- **Accent**: `#f59e0b` (amber gold)
- **Background**: `#f0f9ff` (light blue tint)
- **Fonts**: Inter (400, 500, 600, 700)

## Workflow
- **Dev**: `pnpm --filter @workspace/realmed-pharma run dev`
- **Workflow name**: `artifacts/realmed-pharma: expo`
