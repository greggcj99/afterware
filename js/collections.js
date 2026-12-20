// How the Store presents the shelf by default: by the time of day, by life moments, and a
// handful of quick tools. Each list names shelf apps by key; unknown keys are skipped.
import { STARTERS } from './starters.js';

const byKey = new Map(STARTERS.map((s) => [s.key, s]));
export const pickApps = (keys) => keys.map((k) => byKey.get(k)).filter(Boolean);

// The part of the day, with the apps that tend to be useful then.
export const MOMENTS = {
  morning: { title: 'For this morning', kicker: 'Morning', greet: 'Good morning',
    keys: ['didi', 'pills', 'morningroutine', 'glasses', 'breakfastideas', 'supplements', 'routine', 'pickup', 'lunchnotes', 'traintimes', 'commutecost', 'coffeecups', 'wordofday', 'weight'] },
  midday: { title: 'For the middle of the day', kicker: 'Afternoon', greet: 'Good afternoon',
    keys: ['focus', 'eyebreak', 'neckstretches', 'pantry', 'errands', 'carttotal', 'parkingmeter', 'tipcalc', 'storehours', 'hoursofwork', 'timesheet', 'dailylimit', 'meetingplanner', 'packages'] },
  evening: { title: 'For tonight', kicker: 'Evening', greet: 'Good evening',
    keys: ['dinner', 'weeknightdinners', 'mealplan', 'leftovers', 'airfryer', 'sheetpan', 'timers', 'kitchenreset', 'homework', 'afterschoolqs', 'moviediary', 'wheretowatch', 'dogwalks', 'pastadinners'] },
  night: { title: 'Before bed', kicker: 'Night', greet: 'Still up',
    keys: ['sleep', 'winddown', 'whitenoise', 'bodyscan', 'caffeinecutoff', 'meditation', 'gratitude', 'smallwins', 'dreams', 'journal', 'breathe', 'scratchpad', 'mood', 'yogasleep'] },
  weekend: { title: 'For the weekend', kicker: 'Weekend', greet: 'Happy weekend',
    keys: ['weekendplans', 'daytrips', 'freethings', 'weekendprojects', 'quicktidy', 'weeklyreset', 'hardwarerun', 'farmersmarket', 'boardgames', 'trailstotry', 'picnic', 'gardenjournal', 'batchcook', 'brunch'] },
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
    keys: ['giftbudget', 'gifts', 'kidwishlists', 'stockingstuffers', 'holidayplans', 'cardlist', 'secretsanta', 'holidaylights', 'holidaymovies', 'thanksgiving', 'holidaybaking', 'holidaycrafts', 'teachergifts', 'thankyous'] },
  { key: 'money', name: 'A money reset', line: 'Know where it goes, then make a plan.', months: [0],
    keys: ['moneyreview', 'monthlybudget', 'budgetguide', 'spending', 'subs', 'autopay', 'billnegotiate', 'habitcost', 'dailylimit', 'savingsrate', 'debtpayoff', 'studentloans', 'utilization', 'yearendmoney'] },
  { key: 'fit', name: 'Getting fit', line: 'Move more, and see it add up.', months: [0, 3],
    keys: ['c25k', 'beginnerstrength', 'bodyweight', 'warmup', 'workout', 'activeminutes', 'running', 'racepredict', 'gymbag', 'platecalc', 'homeworkout20', 'calorieneeds', 'proteinsources', 'healthyswaps'] },
  { key: 'trip', name: 'Planning a trip', line: 'From packing to splitting the costs.', months: [5, 6],
    keys: ['trip', 'packing', 'longflight', 'carryon', 'flights', 'hotels', 'traveldocs', 'plugs', 'jetlag', 'travelbudget', 'vacationleave', 'bagweight', 'phrases', 'itinerary'] },
  { key: 'school', name: 'Back to school', line: 'Supplies, schedules and homework help.', months: [7, 8],
    keys: ['schoolsupplies', 'schooldates', 'pickup', 'practice', 'homework', 'permissionslips', 'reportcards', 'afterschoolqs', 'afterschoolsnacks', 'lunchbox', 'lunchnotes', 'readingmins', 'studytips', 'classparents'] },
  { key: 'baby', name: 'A new baby', line: 'From the hospital bag to first foods.', months: [],
    keys: ['pregnancy', 'birthplan', 'kickcounter', 'hospitalbag', 'newborn', 'babynames', 'babylog', 'bottleamounts', 'diapersizes', 'babycare', 'babyproof', 'carseat', 'safesleep', 'leaveplan'] },
  { key: 'moving', name: 'Moving house', line: 'Boxes, accounts and the new place.', months: [4],
    keys: ['moving', 'addresschange', 'boxes', 'utilityaccounts', 'declutter', 'househunt', 'aptviewing', 'lease', 'willitfit', 'movingcosts', 'roommeasure', 'paintcalc', 'movingtruck', 'neighbors'] },
  { key: 'hosting', name: 'Having people over', line: 'Who’s coming, what to cook, what to play.', months: [],
    keys: ['guestlist', 'partyplan', 'dinnerguests', 'potluck', 'partyquant', 'cocktails', 'mocktails', 'grillguide', 'guestprep', 'partyplaylist', 'partygames', 'cheeseboard', 'charades', 'gamenightsnacks'] },
  { key: 'pet', name: 'A new pet', line: 'Getting ready, training and care.', months: [],
    keys: ['newpet', 'puppytraining', 'dogday', 'vet', 'fleaheartworm', 'dogfoods', 'catplants', 'dogwalks', 'dogparks', 'petgrooming', 'petweight', 'petsitter', 'puppyshots', 'lostpet'] },
  { key: 'gamenight', name: 'Game night', line: 'Scores, timers and something to play.', months: [],
    keys: ['boardgames', 'gamewinners', 'cardrules', 'scores', 'sandtimer', 'guessword', 'categories', 'trivia', 'spades', 'dicegames', 'fourinarow', 'dotsboxes', 'deck', 'gamenightsnacks'] },
  { key: 'diy', name: 'Fixing up the house', line: 'Measure twice, buy once.', months: [3, 4],
    keys: ['homefix', 'toolbox', 'hardwarerun', 'hanging', 'picturehang', 'wallanchors', 'paintcalc', 'drillbits', 'drywall', 'deckboards', 'contractorquotes', 'stairs', 'maintlog', 'weekendprojects'] },
  { key: 'calm', name: 'A calmer mind', line: 'Small things for stressful days.', months: [],
    keys: ['grounding', 'breathe', 'stressrelief', 'worryjournal', 'thoughtrecord', 'smallwins', 'affirmations', 'bodyscan', 'meditation', 'feelings', 'panicattack', 'winddown', 'gratitude', 'supportcontacts'] },
  { key: 'race', name: 'Training for a race', line: 'From the first 5K to a half marathon.', months: [2, 8],
    keys: ['c25k', 'tenkplan', 'halfplan', 'runningform', 'running', 'miletime', 'fivek', 'racepredict', 'treadmillpace', 'raceday', 'preworkoutfood', 'electrolytes', 'recoverytips', 'raceresults'] },
  { key: 'checkup', name: 'Doctor visits', line: 'Get ready, ask the right things, keep the results.', months: [],
    keys: ['physicalprep', 'newdoctor', 'telehealth', 'doctorqs', 'bloodtest', 'labs', 'mydoctors', 'medicalid', 'screenings', 'vaccines', 'refills', 'medcabinet', 'bpcategories', 'cholesterolnumbers'] },
  { key: 'tech', name: 'A tech tidy-up', line: 'Faster Wi-Fi, more space, safer accounts.', months: [0],
    keys: ['wififix', 'phonespace', 'backupcheck', 'accountsecurity', 'slowcomputer', 'newphone', 'sellphone', 'printerfix', 'bluetoothfix', 'newtvsetup', 'chargers', 'serials', 'filetypes', 'cabletypes'] },
];

// The in-season moment comes first; the rest keep their order.
export function lifeOrder(d = new Date()) {
  const m = d.getMonth();
  return [...LIFE].sort((a, b) => (b.months.includes(m) ? 1 : 0) - (a.months.includes(m) ? 1 : 0));
}

// Small tools people reach for in a hurry.
export const QUICK = ['tipcalc', 'percent', 'units', 'stopwatch', 'timezone', 'addingmachine', 'scratchpad', 'yesno'];

// A collection filter for the shelf page: 'c:<key>' for a life moment, 'm:<key>' for a time of day.
export function collection(id) {
  if (!id || !id.includes(':')) return null;
  const [t, k] = id.split(':');
  if (t === 'c') { const c = LIFE.find((x) => x.key === k); return c && { name: c.name, line: c.line, apps: pickApps(c.keys) }; }
  if (t === 'm') { const c = MOMENTS[k]; return c && { name: c.title, line: '', apps: pickApps(c.keys) }; }
  return null;
}
