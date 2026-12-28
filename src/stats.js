// Pure aggregation logic — no I/O, so it is trivially testable.

export const CAPACITY_PER_DAY = 8;

// Prices in OMR; AED is always 10x in this business.
export const PRICES = {
  fun_dive_gear: 45,
  fun_dive_own: 39,
  discover: 45,
  snorkel: 15,
};

export function bookingTotal(b) {
  if (b.activity === 'fun_dive') {
    const own = b.ownGearGuests ?? 0;
    return (b.guests - own) * PRICES.fun_dive_gear + own * PRICES.fun_dive_own;
  }
  return b.guests * (PRICES[b.activity] ?? 0);
}

const iso = (d) => d.toISOString().slice(0, 10);
export function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}

// Seats taken on a day: confirmed bookings + live holds. Cancelled and
// released/expired holds free their seats.
export function seatsTaken(bookings, date) {
  return bookings
    .filter((b) => b.date === date && (b.status === 'confirmed' || b.status === 'held'))
    .reduce((sum, b) => sum + b.guests, 0);
}

export function daySummary(bookings, date, capacity = CAPACITY_PER_DAY) {
  const taken = seatsTaken(bookings, date);
  const confirmed = bookings.filter((b) => b.date === date && b.status === 'confirmed');
  return {
    date,
    capacity,
    taken,
    available: Math.max(0, capacity - taken),
    occupancyPct: Math.round((taken / capacity) * 100),
    bookings: confirmed.length,
    revenueOmr: confirmed.reduce((s, b) => s + bookingTotal(b), 0),
  };
}

export function revenueBetween(bookings, from, to) {
  // Inclusive range, confirmed bookings only. Holds are pipeline, not revenue.
  return bookings
    .filter((b) => b.status === 'confirmed' && b.date >= from && b.date <= to)
    .reduce((s, b) => s + bookingTotal(b), 0);
}

export function pipelineValue(bookings) {
  return bookings
    .filter((b) => b.status === 'held')
    .reduce((s, b) => s + bookingTotal(b), 0);
}

export function mixBy(bookings, key) {
  const out = {};
  for (const b of bookings.filter((x) => x.status === 'confirmed')) {
    out[b[key]] = (out[b[key]] ?? 0) + b.guests;
  }
  return out;
}

export function buildSummary(bookings, today) {
  const week = Array.from({ length: 7 }, (_, i) => daySummary(bookings, addDays(today, i)));
  const monthStart = today.slice(0, 8) + '01';
  const monthEnd = addDays(monthStart, 32).slice(0, 8) + '01';
  return {
    today: daySummary(bookings, today),
    week,
    revenue: {
      todayOmr: revenueBetween(bookings, today, today),
      next7DaysOmr: revenueBetween(bookings, today, addDays(today, 6)),
      monthOmr: revenueBetween(bookings, monthStart, addDays(monthEnd, -1)),
      pipelineOmr: pipelineValue(bookings),
    },
    guestsByActivity: mixBy(bookings, 'activity'),
    guestsBySource: mixBy(bookings, 'source'),
    upcoming: bookings
      .filter((b) => b.date >= today && b.status !== 'cancelled')
      .sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name))
      .map((b) => ({ ...b, totalOmr: bookingTotal(b), totalAed: bookingTotal(b) * 10 })),
  };
}
