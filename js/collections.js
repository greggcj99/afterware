// How the Store presents the shelf by default: by the time of day, by life moments, and a
// handful of quick tools. Each list names shelf apps by key; unknown keys are skipped.
import { STARTERS } from './starters.js';

const byKey = new Map(STARTERS.map((s) => [s.key, s]));
export const pickApps = (keys) => keys.map((k) => byKey.get(k)).filter(Boolean);

// The part of the day, with the apps that tend to be useful then.
export const MOMENTS = {
  morning: { title: 'For this morning', kicker: 'Morning', greet: 'Good morning',
    keys: ['didi', 'pills', 'morningstretch', 'glasses', 'supplements', 'routine', 'lunchbox', 'traintimes', 'carpool', 'coffeecups', 'sevenmin', 'weight', 'bp', 'payday'] },
  midday: { title: 'For the middle of the day', kicker: 'Afternoon', greet: 'Good afternoon',
    keys: ['focus', 'eyebreak', 'stretch', 'pantry', 'errands', 'carttotal', 'parkingmeter', 'tipcalc', 'unitprice', 'parked', 'hours', 'grocerybudget', 'timezone', 'packages'] },
  evening: { title: 'For tonight', kicker: 'Evening', greet: 'Good evening',
    keys: ['dinner', 'mealplan', 'leftovers', 'timers', 'recipes', 'recipescaler', 'eggtimer', 'homework', 'readingmins', 'dinnerq', 'tvshows', 'dogwalks', 'chorechart', 'movienight'] },
  night: { title: 'Before bed', kicker: 'Night', greet: 'Still up',
    keys: ['sleep', 'whitenoise', 'sleeptips', 'sleepcalc', 'meditation', 'gratitude', 'journal', 'breathe', 'brush', 'screenlight', 'bigclock', 'mood', 'booklog', 'didi'] },
  weekend: { title: 'For the weekend', kicker: 'Weekend', greet: 'Happy weekend',
    keys: ['weekendplans', 'daytrips', 'weekendprojects', 'homefix', 'boardgames', 'picnic', 'dayhike', 'places', 'laundry', 'deepclean', 'lawncare', 'garden', 'batchcook', 'datenight'] },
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
    keys: ['giftbudget', 'gifts', 'advent', 'cardlist', 'secretsanta', 'holidaytips', 'holidaymovies', 'thanksgiving', 'turkey', 'wishlist', 'holidaydecor', 'guestprep', 'thankyous', 'returns'] },
  { key: 'money', name: 'A money reset', line: 'Know where it goes, then make a plan.', months: [0],
    keys: ['moneyreview', 'monthlybudget', 'budget503020', 'spending', 'subs', 'billnegotiate', 'annualcosts', 'emergencyfund', 'nospend', 'waitlist', 'debtpayoff', 'ccpayoff', 'envelopes100', 'networth'] },
  { key: 'fit', name: 'Getting fit', line: 'Move more, and see it add up.', months: [0, 3],
    keys: ['c25k', 'sevenmin', 'workoutplan', 'workout', 'running', 'gymbag', 'steps', 'squat30', 'pushups', 'hrzones', 'calorieneeds', 'macros', 'weight', 'measurements'] },
  { key: 'trip', name: 'Planning a trip', line: 'From packing to splitting the costs.', months: [5, 6],
    keys: ['trip', 'packing', 'flights', 'hotels', 'traveldocs', 'flightcheck', 'toiletries', 'travelbudget', 'vacationleave', 'roadtrip', 'roadgames', 'phrases', 'currency', 'tripjournal'] },
  { key: 'school', name: 'Back to school', line: 'Supplies, schedules and homework help.', months: [7, 8],
    keys: ['schoolsupplies', 'schooldates', 'activities', 'homework', 'carpool', 'routine', 'lunchbox', 'readingmins', 'spelling', 'timestables', 'flashcards', 'playdates', 'gpa', 'grade'] },
  { key: 'baby', name: 'A new baby', line: 'From the hospital bag to first foods.', months: [],
    keys: ['pregnancy', 'hospitalbag', 'newborn', 'contractions', 'babynames', 'babylog', 'pumping', 'diaperbag', 'napschedule', 'babyproof', 'carseat', 'milestones', 'firstfoods', 'babyshower'] },
  { key: 'moving', name: 'Moving house', line: 'Boxes, accounts and the new place.', months: [4],
    keys: ['moving', 'boxes', 'utilityaccounts', 'declutter', 'donatebox', 'roommeasure', 'inventory', 'sqft', 'paintcalc', 'paintcolors', 'pros', 'neighbors', 'sparekeys', 'wifi'] },
  { key: 'hosting', name: 'Having people over', line: 'Who’s coming, what to cook, what to play.', months: [],
    keys: ['guestlist', 'partyplan', 'potluck', 'partyquant', 'pizzacalc', 'winepairing', 'grillguide', 'guestprep', 'wifi', 'icebreakers', 'dinnerq', 'charades', 'boardgames', 'karaoke'] },
  { key: 'pet', name: 'A new pet', line: 'Getting ready, training and care.', months: [],
    keys: ['newpet', 'puppytraining', 'dogday', 'vet', 'dogwalks', 'petweight', 'petsitter', 'dogage', 'fishtank'] },
  { key: 'gamenight', name: 'Game night', line: 'Scores, timers and something to play.', months: [],
    keys: ['boardgames', 'cardrules', 'scores', 'sandtimer', 'charades', 'trivia', 'hangman', 'tictactoe', 'fourinarow', 'darts', 'deck', 'dice', 'bingo', 'wouldyourather'] },
];

// The in-season moment comes first; the rest keep their order.
export function lifeOrder(d = new Date()) {
  const m = d.getMonth();
  return [...LIFE].sort((a, b) => (b.months.includes(m) ? 1 : 0) - (a.months.includes(m) ? 1 : 0));
}

// Small tools people reach for in a hurry.
export const QUICK = ['tipcalc', 'percent', 'units', 'stopwatch', 'timezone', 'wheel', 'bigsign', 'screenlight'];

// A collection filter for the shelf page: 'c:<key>' for a life moment, 'm:<key>' for a time of day.
export function collection(id) {
  if (!id || !id.includes(':')) return null;
  const [t, k] = id.split(':');
  if (t === 'c') { const c = LIFE.find((x) => x.key === k); return c && { name: c.name, line: c.line, apps: pickApps(c.keys) }; }
  if (t === 'm') { const c = MOMENTS[k]; return c && { name: c.title, line: '', apps: pickApps(c.keys) }; }
  return null;
}
