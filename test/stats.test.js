import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bookingTotal, seatsTaken, daySummary, revenueBetween, buildSummary } from '../src/stats.js';
import { sampleBookings } from '../src/data.js';

const B = (over) => ({ id: 'X', date: '2027-01-16', name: 'A', guests: 2, ownGearGuests: 0, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed', ...over });

test('mixed gear pricing: 2 with gear + 1 own = 129 OMR', () => {
  assert.equal(bookingTotal(B({ guests: 3, ownGearGuests: 1 })), 129);
});
test('discover and snorkel pricing', () => {
  assert.equal(bookingTotal(B({ activity: 'discover' })), 90);
  assert.equal(bookingTotal(B({ activity: 'snorkel', guests: 4 })), 60);
});
test('cancelled bookings free seats, holds take them', () => {
  const list = [B({ guests: 4 }), B({ guests: 2, status: 'held' }), B({ guests: 2, status: 'cancelled' })];
  assert.equal(seatsTaken(list, '2027-01-16'), 6);
});
test('day summary occupancy and revenue exclude holds', () => {
  const s = daySummary([B({ guests: 4 }), B({ guests: 2, status: 'held' })], '2027-01-16');
  assert.equal(s.taken, 6); assert.equal(s.available, 2);
  assert.equal(s.occupancyPct, 75); assert.equal(s.revenueOmr, 180);
});
test('revenue range is inclusive and confirmed-only', () => {
  const list = [B({ date: '2027-01-01' }), B({ date: '2027-01-31' }), B({ date: '2027-02-01' }), B({ status: 'held' })];
  assert.equal(revenueBetween(list, '2027-01-01', '2027-01-31'), 180);
});
test('summary builds 7 days, pipeline and upcoming sorted', () => {
  const s = buildSummary(sampleBookings('2026-12-28'), '2026-12-28');
  assert.equal(s.week.length, 7);
  assert.ok(s.revenue.pipelineOmr > 0);
  assert.ok(s.upcoming.every((b) => b.date >= '2026-12-28' && b.status !== 'cancelled'));
  assert.ok(s.upcoming.every((b) => b.totalAed === b.totalOmr * 10));
});
