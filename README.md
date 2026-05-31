---

## Stack

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

Chosen because it provides a clean MVC separation in a single codebase, matches the real-world stack Modo is likely using, and deploys to Vercel in one step.

---

## Architecture — MVC

| Layer | File | Responsibility |
|---|---|---|
| **Model** | `lib/vehicles.ts` | Fetches data from the API, sanitises it, provides fallback |
| **Controller** | `app/api/vehicles/route.ts` | Handles HTTP requests, calls the model, returns JSON |
| **View** | `app/page.tsx` + `components/VehicleCard.tsx` | Renders the vehicle grid, no business logic |

---

## Running locally

```bash
npm install
echo "API_URL=YOUR_API_URL" > .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Data handling

The provided dataset contains several real-world inconsistencies. Each is handled explicitly:

| Issue | Where | How |
|---|---|---|
| Leading comma in JSON | `vehicles.json` | Stripped before parsing in `lib/vehicles.ts` |
| `null` location_description | Vehicles 3 & 4 | Rendered as "Location not available" — never crashes |
| API unavailable or non-200 | `fetchVehicles()` | logs server-side warning, and appropriate error message |
| Malformed or incomplete records | `sanitise()` | Records missing id / make / model / year are dropped cleanly |

---

## SQL

### `schema.sql`
`CREATE TABLE vehicles` with:
- Type-appropriate columns with NOT NULL and CHECK constraints
- Nullable `location_description` — two records in the dataset have no value; NULL communicates "unknown" more honestly than a placeholder string
- Index on `location_id` to support availability queries efficiently

### `query.sql`
Finds the first vehicle at locations 3, 4, or 5 with a continuous availability window of at least 8 hours from April 15, 2026.

Four cases are handled:
1. Vehicle has no bookings at all
2. Gap from search start to the first booking
3. Gap between two consecutive bookings
4. Gap after the last booking

**Result:** Vehicle 5 — Mazda MX-5, location 5 (Downtown Vancouver - Waterfront)
Available from `2026-04-15 00:00:00+00` with no end bound (zero bookings in dataset).

---

## Deploying to Vercel

```bash
npx vercel
```
