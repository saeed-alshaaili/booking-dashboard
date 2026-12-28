# Booking Dashboard

A one-page dashboard for a small tour/dive operator: how full is the
boat today, what's booked this week, and what is it worth?

Third piece of a small booking toolkit, after
[booking-api](https://github.com/saeed-alshaaili/booking-api) (holds and
confirmations) and
[whatsapp-bot-demo](https://github.com/saeed-alshaaili/whatsapp-bot-demo)
(the guest-facing chat flow). This is the operator's view of the same
data.

## Why

Bookings arrive over WhatsApp, a website and partners, and live in
someone's head or a chat thread. The questions that matter every
morning are simple: **how many seats are left today, who is coming this
week, and how much confirmed revenue is on the books?** This page
answers those three at a glance.

## Run it

No dependencies — just Node.js 20+.

```bash
npm start          # http://localhost:3002  (PORT env var overrides)
npm test           # node --test, 6 tests
```

## What it shows

- **Today on the boat** — seats taken / capacity (8), seats left,
  occupancy bar. Live holds count as taken; cancelled bookings free
  their seats.
- **Revenue** — today, next 7 days and month, in OMR with AED alongside
  (AED is always 10× here). **Confirmed bookings only** — held seats
  are shown separately as pipeline value, because a hold is not money.
- **Next 7 days** — one column per day: seats taken and confirmed
  revenue, full days highlighted.
- **Upcoming bookings** — searchable, filterable by status and
  activity, with mixed-gear pricing done right (2 guests with gear +
  1 with own gear = 45 + 45 + 39 = 129 OMR / 1,290 AED).
- **Mix** — guests by activity and by source (WhatsApp / website /
  partner), so you can see which channel actually fills the boat.

## How it works

- `src/stats.js` — pure aggregation functions (pricing, seats taken,
  day/week/month summaries). No I/O, so the tests are instant.
- `src/data.js` — sample bookings generated relative to today, so the
  demo always looks alive. Fictional names, real price list.
- `src/server.js` — zero-dependency HTTP server: `/` serves the page,
  `/api/summary` returns the aggregated JSON, `/health` for checks.
- `public/index.html` — the whole front end in one file, vanilla JS,
  no build step, no CDN. Fetches `/api/summary` and renders.

## Design decisions

- **Holds are pipeline, not revenue.** Counting held seats as income
  is how operators fool themselves; the dashboard keeps them visible
  but separate.
- **Aggregation on the server, rendering on the client.** The API
  returns one summary object; the page never re-implements pricing.
- **Sample data is relative to today.** A demo frozen on a fixed date
  looks dead a week later.

## Limitations

Deliberately the smallest honest version:

- **Sample data, in memory.** Wiring it to booking-api's store (or a
  real database) is the obvious next step — the summary shape would
  not change.
- **No auth.** An operator dashboard needs a login before it touches
  real guest data; names and phone numbers are personal data.
- **One departure per day, one boat.** Multi-trip days would key
  capacity by `date + tripId`, same as the API's roadmap.
- **No editing.** Read-only by design for now; confirm/release actions
  belong behind auth and an audit trail.

## Status

Demo built December 2026. Prices and capacity model the real business
it was built for; guest names are fictional.
