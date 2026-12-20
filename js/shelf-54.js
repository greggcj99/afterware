// Shelf, part fifty-four: health and habits (numbers over time, and health logs).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf54(doc) {
  const { list, L, N } = kit(doc, 'health');
  const log = (k, n, i, c, b, a, fields, x = {}) => L(k, n, i, c, b, a, fields, { sort: { k: 'd', desc: true }, count: '# entries', ...x });

  N('hrv', 'Heart Rate Variability', 'heart-pulse', Z.r, '52 ms this morning.', 'Log HRV from your watch or ring. Higher usually means better recovered.',
    { placeholder: 'HRV (ms)', unit: 'ms', latest: 'Latest', note: 'Note', days: 7 });
  N('bodyfatlog', 'Body Fat Log', 'scale', Z.o, '22.4% this month.', 'Track body fat percentage over time, from a scale or measurements.',
    { placeholder: 'Body fat %', unit: '%', latest: 'Latest', note: 'How measured', days: 90 });
  N('cholesterol', 'Cholesterol', 'heart-pulse', Z.y, 'Total 188, LDL 104.', 'Log cholesterol results from blood tests. Note LDL and HDL in the note.',
    { placeholder: 'Total (mg/dL)', unit: 'mg/dL', goal: 200, latest: 'Latest total', note: 'LDL, HDL', days: 365 });
  N('a1c', 'A1C', 'droplet', Z.b, '5.9% at last check.', 'Track A1C results over time.',
    { placeholder: 'A1C %', unit: '%', goal: 5.7, latest: 'Latest', note: 'Note', days: 365 });
  N('anxiety', 'Anxiety Level', 'brain', Z.v, '3 out of 10 today.', 'Rate anxiety from 0 to 10 and note what was going on, to spot patterns.',
    { placeholder: '0 to 10', unit: '', latest: 'Latest', note: 'What was going on', days: 7 });
  N('miletime', 'Mile Time', 'footprints', Z.g, '8:42 → 8:15 this year.', 'Log your mile time in minutes (8.5 = 8:30) to watch it drop.',
    { placeholder: 'Minutes, e.g. 8.5', unit: 'min', latest: 'Latest mile', note: 'Where', days: 90 });
  N('fivek', '5K Times', 'trophy', Z.o, 'PB 26:10.', 'Your 5K times in minutes, from races or solo runs.',
    { placeholder: 'Minutes, e.g. 27.5', unit: 'min', latest: 'Latest 5K', note: 'Race or route', days: 180 });
  N('carbs', 'Carb Count', 'apple', Z.am, '142 g today.', 'Daily carbohydrate total in grams.',
    { placeholder: 'Grams today', unit: 'g', latest: 'Latest day', note: 'Note', days: 7 });
  N('outdoors', 'Time Outdoors', 'sun', Z.g, '75 minutes outside today.', 'Minutes spent outside each day. Daylight helps sleep and mood.',
    { placeholder: 'Minutes', unit: 'min', goal: 60, latest: 'Latest day', note: 'What you did', days: 7 });
  N('pullups', 'Pull-Ups', 'dumbbell', Z.k, '8 in a row.', 'Your best set of pull-ups, to track strength.',
    { placeholder: 'Reps', unit: 'reps', latest: 'Latest best set', note: 'Note', days: 30 });
  N('sitreach', 'Sit and Reach', 'activity', Z.te, '+3 inches past your toes.', 'A simple flexibility test. Log how far past (or short of) your toes you reach.',
    { placeholder: 'Inches (− if short)', unit: 'in', latest: 'Latest', note: 'Note', days: 30 });
  N('jumpcount', 'Jump Rope Count', 'activity', Z.p, '320 skips without stopping.', 'Your best number of skips in a row.',
    { placeholder: 'Skips', unit: '', latest: 'Latest best', note: 'Note', days: 30 });
  N('onelegbalance', 'One-Leg Balance', 'footprints', Z.b, '42 seconds, eyes open.', 'How long you can stand on one leg. A simple balance check.',
    { placeholder: 'Seconds', unit: 's', latest: 'Latest', note: 'Left or right, eyes open or closed', days: 30 });

  log('bathroomlog', 'Bathroom Log', 'droplets', Z.br, 'Normal today.', 'A private log of bowel habits for IBS or a doctor’s visit, using the Bristol scale (1 to 7).',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['b', 'Bristol type (1–7)', 'number'], ['n', 'Notes']], { seed: [] });
  log('insulin', 'Insulin Log', 'droplet', Z.b, '6 units with lunch.', 'Insulin doses, with time and what they were for. Follow your care team’s plan.',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['u', 'Units', 'number', ' u'], ['w', 'Type and meal']], { seed: [] });
  log('allergyshots', 'Allergy Shots', 'heart-pulse', Z.te, 'Next shot Thursday.', 'Allergy shot dates, dose and any reaction.',
    [['d', 'Date', 'date'], ['dose', 'Dose'], ['r', 'Reaction, if any']], { seed: [] });
  log('ervisits', 'Urgent Care Visits', 'heart-pulse', Z.r, '2 visits this year.', 'ER and urgent care visits: why, where and what they said.',
    [['d', 'Date', 'date'], ['w', 'Why'], ['p', 'Where'], ['n', 'What they said']], { seed: [] });
  log('surgeries', 'Surgeries and Procedures', 'stethoscope', Z.k, 'Knee scope, 2021.', 'Your own surgeries and procedures, for medical forms.',
    [['n', 'Procedure'], ['d', 'Date', 'date'], ['w', 'Where and doctor']], { seed: [] });
  log('sideeffects', 'Side Effects', 'pill', Z.y, 'New tablet: mild headache.', 'Side effects from medicines, to tell your doctor or pharmacist.',
    [['m', 'Medicine'], ['d', 'Date', 'date'], ['s', 'Side effect'], ['r', 'How bad (1–5)', 'stars']], { seed: [] });
  log('foodexperiments', 'Food Experiments', 'apple', Z.g, 'No dairy 2 weeks: less bloating.', 'Diet changes you try, how long, and what happened.',
    [['n', 'What I changed'], ['d', 'Started', 'date'], ['r', 'Result']], { seed: [] });
  log('kidssick', 'Kids’ Sick Days', 'thermometer', Z.p, 'Leo: 3 sick days this term.', 'When the kids are ill: symptoms, temperature and days off school.',
    [['w', 'Who'], ['d', 'Date', 'date'], ['s', 'Symptoms'], ['t', 'Temperature', 'number', '°']], { seed: [] });
  log('nightwakings', 'Night Wakings', 'moon', Z.v, 'Woke twice, 2 am and 4 am.', 'How often you (or the baby) wake at night, and why.',
    [['d', 'Date', 'date'], ['c', 'Times woken', 'number'], ['w', 'Why, if you know']], { seed: [] });
  log('seizures', 'Seizure Log', 'brain', Z.r, 'Last: 23 days ago.', 'Seizure date, time, length and notes, to share with a neurologist.',
    [['d', 'Date', 'date'], ['t', 'Time', 'time'], ['len', 'Length (seconds)', 'number', ' s'], ['n', 'What happened before and after']], { seed: [] });
  log('skinflares', 'Skin Flare-Ups', 'sun', Z.o, 'Eczema on hands after cold snap.', 'Eczema, psoriasis or rash flare-ups, where, and possible triggers.',
    [['d', 'Date', 'date'], ['w', 'Where on the body'], ['t', 'Possible trigger'], ['s', 'How bad (1–5)', 'stars']], { seed: [] });
  log('coldplunge', 'Cold Plunges', 'thermometer', Z.t, '3 minutes at 50°F.', 'Cold showers and plunges: water temperature and time.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['t', 'Water temp', 'number', '°F']], { right: 'm', seed: [] });
  log('sauna', 'Sauna Sessions', 'flame', Z.am, '15 minutes, 3 rounds.', 'Sauna or steam sessions: time and how you felt.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['n', 'How I felt']], { right: 'm', seed: [] });

  return list;
}
