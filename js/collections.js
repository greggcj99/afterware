// How the Store presents the shelf by default: by the time of day, by life moments, and a
// handful of quick tools. Each list names shelf apps by key; unknown keys are skipped.
import { STARTERS } from './starters.js';

const byKey = new Map(STARTERS.map((s) => [s.key, s]));
export const pickApps = (keys) => keys.map((k) => byKey.get(k)).filter(Boolean);

// The part of the day, with the apps that tend to be useful then.
export const MOMENTS = {
  morning: { title: 'For this morning', kicker: 'Morning', greet: 'Good morning',
    keys: ['didi', 'pills', 'glasses', 'routine', 'lunchbox', 'traintimes', 'carpool', 'weight', 'bp', 'steps', 'workout', 'countdown'] },
  midday: { title: 'For the middle of the day', kicker: 'Afternoon', greet: 'Good afternoon',
    keys: ['focus', 'eyebreak', 'stretch', 'pantry', 'errands', 'carttotal', 'unitprice', 'parked', 'hours', 'expenses', 'itemsplit', 'packages'] },
  evening: { title: 'For tonight', kicker: 'Evening', greet: 'Good evening',
    keys: ['dinner', 'mealplan', 'leftovers', 'timers', 'recipes', 'recipescaler', 'homework', 'readingmins', 'dinnerq', 'tvshows', 'chorechart', 'spelling'] },
  night: { title: 'Before bed', kicker: 'Night', greet: 'Still up',
    keys: ['sleep', 'whitenoise', 'sleepcalc', 'gratitude', 'journal', 'breathe', 'brush', 'screenlight', 'bigclock', 'mood', 'booklog', 'didi'] },
  weekend: { title: 'For the weekend', kicker: 'Weekend', greet: 'Happy weekend',
    keys: ['daytrips', 'homefix', 'boardgames', 'places', 'laundry', 'deepclean', 'lawncare', 'garden', 'garagesale', 'mealplan', 'bucket', 'datenight'] },
};

export function momentNow(d = new Date()) {
  const h = d.getHours(), wk = d.getDay() === 0 || d.getDay() === 6;
  if (h >= 21 || h < 5) return 'night';
  if (wk && h >= 8 && h < 18) return 'weekend';
  if (h < 11) return 'morning';
  if (h < 17) return 'midday';
  return 'evening';
}

// Life moments: a set of apps for something that's happening in your life.
export const LIFE = [
  { key: 'holidays', name: 'The holidays', line: 'Gifts, cards, guests and the budget.', months: [10, 11],
    keys: ['giftbudget', 'gifts', 'cardlist', 'secretsanta', 'wishlist', 'holidaydecor', 'guestprep', 'partyplan', 'guestlist', 'countdown', 'giftcards', 'returns'] },
  { key: 'money', name: 'A money reset', line: 'Know where it goes, then make a plan.', months: [0],
    keys: ['monthlybudget', 'budget503020', 'spending', 'subs', 'bills', 'nospend', 'debtpayoff', 'savingscalc', 'networth', 'envelopes', 'savings52', 'creditscore'] },
  { key: 'fit', name: 'Getting fit', line: 'Move more, and see it add up.', months: [0, 3],
    keys: ['c25k', 'workoutplan', 'workout', 'running', 'steps', 'interval', 'hrzones', 'personalbests', 'caloriesburned', 'weight', 'measurements', 'glasses'] },
  { key: 'trip', name: 'Planning a trip', line: 'From packing to splitting the costs.', months: [5, 6],
    keys: ['trip', 'packing', 'traveldocs', 'travelbudget', 'vacationleave', 'roadtrip', 'phrases', 'currency', 'worldclock', 'tippingguide', 'tripsplit', 'housesitter'] },
  { key: 'school', name: 'Back to school', line: 'Supplies, schedules and homework help.', months: [7, 8],
    keys: ['schoolsupplies', 'activities', 'homework', 'carpool', 'routine', 'lunchbox', 'readingmins', 'spelling', 'timestables', 'flashcards', 'gpa', 'grade'] },
  { key: 'baby', name: 'A new baby', line: 'From the hospital bag to first foods.', months: [],
    keys: ['pregnancy', 'hospitalbag', 'contractions', 'babynames', 'babylog', 'babyproof', 'milestones', 'firstfoods', 'vaccines', 'whitenoise', 'naptimer', 'familyplan'] },
  { key: 'moving', name: 'Moving house', line: 'Boxes, accounts and the new place.', months: [4],
    keys: ['moving', 'boxes', 'utilityaccounts', 'inventory', 'sqft', 'paintcalc', 'pros', 'models', 'homefix', 'wifi', 'emergencykit', 'seasonal'] },
  { key: 'hosting', name: 'Having people over', line: 'Who’s coming, what to cook, what to play.', months: [],
    keys: ['guestlist', 'partyplan', 'potluck', 'partyquant', 'pizzacalc', 'guestprep', 'wifi', 'dinnerq', 'charades', 'boardgames', 'scores', 'matchscore'] },
];

// The in-season moment comes first; the rest keep their order.
export function lifeOrder(d = new Date()) {
  const m = d.getMonth();
  return [...LIFE].sort((a, b) => (b.months.includes(m) ? 1 : 0) - (a.months.includes(m) ? 1 : 0));
}

// Small tools people reach for in a hurry.
export const QUICK = ['split', 'percent', 'units', 'stopwatch', 'wheel', 'bigsign', 'screenlight', 'coin'];

// A collection filter for the shelf page: 'c:<key>' for a life moment, 'm:<key>' for a time of day.
export function collection(id) {
  if (!id || !id.includes(':')) return null;
  const [t, k] = id.split(':');
  if (t === 'c') { const c = LIFE.find((x) => x.key === k); return c && { name: c.name, line: c.line, apps: pickApps(c.keys) }; }
  if (t === 'm') { const c = MOMENTS[k]; return c && { name: c.title, line: '', apps: pickApps(c.keys) }; }
  return null;
}
