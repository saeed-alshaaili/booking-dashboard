// Sample data, generated relative to "today" so the demo always looks alive.
// Names are fictional first names; prices mirror the real price list.
import { addDays } from './stats.js';

export function sampleBookings(today) {
  const d = (n) => addDays(today, n);
  return [
    { id: 'BK-1041', date: d(0), name: 'Megan', guests: 2, ownGearGuests: 0, activity: 'fun_dive', source: 'partner', status: 'confirmed' },
    { id: 'BK-1042', date: d(0), name: 'Omar', guests: 2, ownGearGuests: 2, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed' },
    { id: 'BK-1043', date: d(0), name: 'Sara', guests: 2, ownGearGuests: 0, activity: 'snorkel', source: 'website', status: 'held' },
    { id: 'BK-1044', date: d(1), name: 'Family group', guests: 4, ownGearGuests: 0, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed' },
    { id: 'BK-1045', date: d(1), name: 'Lena', guests: 2, ownGearGuests: 0, activity: 'discover', source: 'website', status: 'confirmed' },
    { id: 'BK-1046', date: d(2), name: 'Khalid', guests: 3, ownGearGuests: 1, activity: 'fun_dive', source: 'partner', status: 'confirmed' },
    { id: 'BK-1047', date: d(3), name: 'Yuki', guests: 2, ownGearGuests: 2, activity: 'fun_dive', source: 'website', status: 'confirmed' },
    { id: 'BK-1048', date: d(3), name: 'Ahmed', guests: 4, ownGearGuests: 0, activity: 'snorkel', source: 'whatsapp', status: 'held' },
    { id: 'BK-1049', date: d(4), name: 'Munther', guests: 4, ownGearGuests: 0, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed' },
    { id: 'BK-1050', date: d(5), name: 'Munther', guests: 4, ownGearGuests: 0, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed' },
    { id: 'BK-1051', date: d(6), name: 'Chen', guests: 6, ownGearGuests: 2, activity: 'fun_dive', source: 'partner', status: 'confirmed' },
    { id: 'BK-1038', date: d(-2), name: 'Fatima', guests: 2, ownGearGuests: 0, activity: 'discover', source: 'website', status: 'confirmed' },
    { id: 'BK-1039', date: d(-1), name: 'Jonas', guests: 2, ownGearGuests: 2, activity: 'fun_dive', source: 'partner', status: 'cancelled' },
    { id: 'BK-1040', date: d(-1), name: 'Aisha', guests: 3, ownGearGuests: 0, activity: 'fun_dive', source: 'whatsapp', status: 'confirmed' },
  ];
}
