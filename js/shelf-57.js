// Shelf, part fifty-seven: health and habits (food guides and health calculators).
import { kit, Z } from './kit2.js';
import { f, o, R, M, D, DATE } from './kit.js';

export function shelf57(doc) {
  const { list, G, K } = kit(doc, 'health');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };
const fmt = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });`;
  const food = (k, n, i, c, b, a, sub, rows, note) => G(k, n, i, c, b, a, sub, rows, note || 'Talk to a doctor or dietitian about your own needs.');

  food('proteinsources', 'Protein Sources', 'utensils', Z.r, 'Chicken breast: 31 g per 100 g.', 'How much protein is in everyday foods.',
    'Grams of protein, roughly.', [['Animal', [['Chicken breast (100 g cooked)', '31 g'], ['Canned tuna (100 g)', '25 g'], ['Salmon (100 g)', '22 g'], ['Lean beef mince (100 g)', '26 g'], ['Egg (1 large)', '6 g'], ['Greek yogurt (170 g)', '17 g'], ['Cottage cheese (1/2 cup)', '12 g'], ['Milk (1 cup)', '8 g']]], ['Plant', [['Lentils (1 cup cooked)', '18 g'], ['Chickpeas (1 cup)', '15 g'], ['Tofu, firm (100 g)', '15 g'], ['Edamame (1 cup)', '17 g'], ['Peanut butter (2 tbsp)', '7 g'], ['Oats (1/2 cup dry)', '5 g']]]]);
  food('ironfoods', 'Iron-Rich Foods', 'utensils', Z.br, 'Pair with vitamin C.', 'Foods high in iron and how to absorb more of it.',
    'Vitamin C helps; tea and coffee with meals make it harder.', [['Best sources', [['Red meat', 'Easiest to absorb'], ['Liver', 'Very high (avoid in pregnancy)'], ['Mussels and clams', ''], ['Lentils and beans', ''], ['Tofu', ''], ['Spinach and kale', ''], ['Fortified cereal', ''], ['Pumpkin seeds', '']]], ['Absorb more', [['Add vitamin C', 'Peppers, citrus, tomatoes'], ['Tea and coffee', 'Between meals, not with'], ['Cast iron pan', 'Adds a little']]]]);
  food('calciumfoods', 'Calcium-Rich Foods', 'utensils', Z.b, 'Adults need about 1,000 mg.', 'Where to get calcium, with and without dairy.',
    'Milligrams, roughly.', [['Dairy', [['Milk (1 cup)', '300 mg'], ['Yogurt (1 cup)', '300 to 450 mg'], ['Cheddar (30 g)', '200 mg']]], ['Non-dairy', [['Fortified plant milk (1 cup)', '300 mg'], ['Canned salmon with bones (85 g)', '180 mg'], ['Firm tofu set with calcium (1/2 cup)', '250 to 400 mg'], ['Kale (1 cup cooked)', '180 mg'], ['Almonds (30 g)', '75 mg'], ['White beans (1 cup)', '160 mg']]]]);
  food('fibrefoods', 'High-Fibre Foods', 'salad', Z.g, 'Aim for 25 to 35 g a day.', 'Foods packed with fibre, and how to add more without discomfort.',
    'Add fibre slowly and drink more water.', [['Foods', [['Lentils (1 cup cooked)', '15 g'], ['Black beans (1 cup)', '15 g'], ['Raspberries (1 cup)', '8 g'], ['Pear with skin', '6 g'], ['Oats (1 cup cooked)', '4 g'], ['Chia seeds (1 tbsp)', '4 g'], ['Broccoli (1 cup)', '5 g'], ['Whole-wheat pasta (1 cup)', '6 g'], ['Avocado (half)', '5 g'], ['Popcorn (3 cups)', '3.5 g']]]]);
  food('mediterranean', 'Mediterranean Diet', 'salad', Z.te, 'Olive oil, fish, veg, beans.', 'What the Mediterranean way of eating looks like day to day.',
    'One of the best-studied ways to eat for heart health.', [['Every day', [['Vegetables and fruit', 'Lots'], ['Whole grains', 'Bread, pasta, rice'], ['Olive oil', 'Main fat'], ['Beans, nuts, seeds', ''], ['Herbs and spices', 'Instead of salt']]], ['Weekly', [['Fish and seafood', 'Twice a week or more'], ['Poultry, eggs, cheese, yogurt', 'Moderate']]], ['Sometimes', [['Red meat', 'A few times a month'], ['Sweets', 'Special occasions']]]]);
  food('dashdiet', 'DASH Diet', 'heart-pulse', Z.r, 'For lower blood pressure.', 'The DASH eating plan for blood pressure, in servings a day.',
    'Based on about 2,000 calories a day.', [['Daily servings', [['Grains', '6 to 8 (mostly whole)'], ['Vegetables', '4 to 5'], ['Fruit', '4 to 5'], ['Low-fat dairy', '2 to 3'], ['Lean meat, fish, poultry', '6 oz or less'], ['Fats and oils', '2 to 3']]], ['Weekly', [['Nuts, seeds, beans', '4 to 5'], ['Sweets', '5 or fewer']]], ['Salt', [['Limit', '2,300 mg a day, ideally 1,500 mg']]]]);
  food('antiinflammatory', 'Anti-Inflammatory Foods', 'leaf', Z.g, 'Berries, oily fish, greens.', 'Foods often recommended for an anti-inflammatory way of eating.',
    'Overall pattern matters more than any one food.', [['Eat more', [['Oily fish', 'Salmon, sardines, mackerel'], ['Berries', ''], ['Leafy greens', ''], ['Olive oil', ''], ['Nuts', 'Walnuts, almonds'], ['Beans and lentils', ''], ['Turmeric and ginger', ''], ['Whole grains', '']]], ['Eat less', [['Sugary drinks', ''], ['Processed meats', ''], ['Refined carbs', 'White bread, pastries'], ['Fried foods', '']]]]);
  food('guthealth', 'Gut Health Foods', 'leaf', Z.y, 'Fibre plus fermented foods.', 'Foods that feed a healthy gut.',
    'Aim for 30 different plants a week (herbs and spices count).', [['Probiotic (fermented)', [['Yogurt with live cultures', ''], ['Kefir', ''], ['Sauerkraut (unpasteurised)', ''], ['Kimchi', ''], ['Miso', ''], ['Kombucha', 'Watch the sugar']]], ['Prebiotic (fibre)', [['Onions, garlic, leeks', ''], ['Bananas (slightly green)', ''], ['Oats', ''], ['Beans and lentils', ''], ['Asparagus', '']]]]);
  food('electrolytes', 'Electrolytes', 'droplets', Z.b, 'Long sweaty workouts? Add salt.', 'When you need electrolytes, and simple ways to get them.',
    'For most workouts under an hour, water is enough.', [['When', [['Exercise over 60 to 90 minutes', ''], ['Heavy sweating or heat', ''], ['Vomiting or diarrhoea', 'Oral rehydration solution'], ['Hangover', '']]], ['Sources', [['Sodium', 'Salty snacks, broth, sports drinks'], ['Potassium', 'Bananas, potatoes, coconut water'], ['Magnesium', 'Nuts, seeds, dark chocolate']]], ['DIY drink', [['1 litre water + 1/4 tsp salt + a splash of juice', '']]]]);
  food('preworkoutfood', 'What to Eat Around Workouts', 'apple', Z.o, 'Banana 30 minutes before.', 'Simple food timing before and after exercise.',
    'Eat what sits well with you.', [['Before', [['2 to 3 hours', 'Normal meal'], ['1 hour', 'Toast with honey, yogurt'], ['30 minutes', 'Banana, a few crackers']]], ['During (over 60 to 90 minutes)', [['30 to 60 g carbs an hour', 'Gels, chews, sports drink']]], ['After', [['Within 2 hours', 'Protein plus carbs'], ['Ideas', 'Chocolate milk, eggs on toast, rice and chicken']]]]);
  food('sleeppositions', 'Best Sleep Positions', 'bed', Z.v, 'Side sleeping for snoring.', 'Which sleep position helps with back pain, snoring, reflux and more.',
    'The best position is the one you sleep well in.', [['By problem', [['Snoring or sleep apnoea', 'Side'], ['Acid reflux', 'Left side, head raised'], ['Low back pain', 'Back with a pillow under knees, or side with pillow between knees'], ['Neck pain', 'Back or side, supportive pillow'], ['Pregnancy', 'Side, ideally left'], ['Shoulder pain', 'Back, or the other side']]]]);
  food('sugarnames', 'Hidden Sugar Names', 'scan-barcode', Z.p, 'Dextrose, maltose, syrup…', 'The many names sugar goes by on food labels.',
    'Ingredients are listed by weight, biggest first.', [['Names', [['Anything ending in -ose', 'Sucrose, glucose, fructose, dextrose, maltose'], ['Syrups', 'Corn syrup, rice syrup, maple, agave'], ['Juice concentrate', ''], ['Honey and molasses', ''], ['Cane juice, evaporated cane', ''], ['Malt', 'Barley malt, maltodextrin']]], ['Limits', [['Added sugar', 'Under 25 g a day (women), 36 g (men) per AHA'], ['4 g', '= 1 teaspoon']]]]);
  food('omega3', 'Omega-3 Foods', 'heart', Z.t, 'Oily fish twice a week.', 'Where to find omega-3 fats.',
    'Fish sources (EPA and DHA) are the most useful.', [['Fish', [['Salmon', ''], ['Mackerel', ''], ['Sardines', ''], ['Herring', ''], ['Trout', ''], ['Anchovies', '']]], ['Plant (ALA)', [['Walnuts', ''], ['Chia seeds', ''], ['Ground flaxseed', ''], ['Hemp seeds', ''], ['Algae oil', 'Vegan source of DHA']]]]);
  food('vitaminguide', 'Vitamins: What They Do', 'pill', Z.y, 'Vitamin D: bones and immunity.', 'What each vitamin does and where to find it.',
    'Most people get enough from food. Ask before taking high doses.', [['Vitamins', [['A', 'Eyes and skin. Carrots, sweet potato'], ['B12', 'Nerves and blood. Meat, dairy, fortified foods'], ['Folate', 'Cells, pregnancy. Leafy greens, beans'], ['C', 'Healing, iron. Citrus, peppers'], ['D', 'Bones. Sunlight, oily fish'], ['E', 'Antioxidant. Nuts, seeds'], ['K', 'Clotting. Leafy greens']]]]);
  food('mineralguide', 'Minerals: What They Do', 'pill', Z.br, 'Magnesium: muscles and sleep.', 'What key minerals do and where to find them.',
    'Ask a doctor before starting supplements.', [['Minerals', [['Calcium', 'Bones. Dairy, tofu'], ['Iron', 'Blood. Meat, beans'], ['Magnesium', 'Muscles, nerves. Nuts, greens'], ['Potassium', 'Blood pressure. Bananas, potatoes'], ['Zinc', 'Immunity. Meat, seeds'], ['Iodine', 'Thyroid. Iodised salt, fish, dairy'], ['Selenium', 'Antioxidant. Brazil nuts (1 or 2 is plenty)']]]]);
  food('plantprotein', 'Plant-Based Basics', 'sprout', Z.g, 'Beans, tofu, lentils, nuts.', 'Getting enough protein, B12 and iron on a plant-based diet.',
    'Vegans need a B12 supplement.', [['Protein', [['Every meal', 'Beans, lentils, tofu, tempeh, seitan'], ['Snacks', 'Nuts, seeds, edamame, hummus']]], ['Watch', [['B12', 'Supplement or fortified foods'], ['Iron', 'Beans + vitamin C'], ['Calcium', 'Fortified milk, calcium tofu'], ['Omega-3', 'Walnuts, flax, algae oil'], ['Vitamin D', 'Especially in winter'], ['Iodine', 'Iodised salt']]]]);
  food('caffeinelist', 'Caffeine in Foods', 'coffee', Z.br, 'Dark chocolate has some too.', 'Hidden caffeine in foods and medicines, not just drinks.',
    'Up to 400 mg a day is fine for most adults.', [['Foods', [['Dark chocolate (30 g)', '20 to 25 mg'], ['Milk chocolate (30 g)', '5 to 10 mg'], ['Coffee ice cream (1 cup)', '30 to 45 mg'], ['Tiramisu', '10 to 30 mg'], ['Decaf coffee', '2 to 15 mg']]], ['Medicines', [['Some headache pills', '65 mg per tablet'], ['Some cold medicines', 'Check the label']]]]);
  food('lowsodium', 'Lower Salt Swaps', 'utensils', Z.t, 'Lemon and herbs, not salt.', 'Easy ways to cut salt without bland food.',
    'Most salt comes from packaged and restaurant food.', [['Swaps', [['Salt at the table', 'Pepper, lemon, vinegar'], ['Canned beans and veg', 'Rinse, or buy no-salt-added'], ['Stock', 'Low-sodium version'], ['Deli meat', 'Roast your own chicken'], ['Soy sauce', 'Reduced-salt'], ['Snacks', 'Unsalted nuts, fruit']]], ['Watch out for', [['Bread', ''], ['Pizza', ''], ['Soup', ''], ['Sauces', ''], ['Cheese', '']]]]);
  food('healthyfats', 'Healthy Fats', 'heart', Z.y, 'Olive oil, avocado, nuts.', 'Which fats to eat more of and which to limit.',
    'Swap rather than cut.', [['Eat more', [['Olive and rapeseed oil', ''], ['Avocado', ''], ['Nuts and seeds', ''], ['Oily fish', '']]], ['Limit', [['Butter and lard', ''], ['Fatty and processed meat', ''], ['Coconut and palm oil', ''], ['Pastries and cakes', '']]], ['Avoid', [['Trans fats', '“Partially hydrogenated” on labels']]]]);
  food('wholegrains', 'Whole Grains Guide', 'leaf', Z.br, 'Oats, brown rice, quinoa.', 'Whole grains to try and how to cook them.',
    'Look for “whole” as the first ingredient.', [['Grains', [['Oats', 'Porridge, overnight oats'], ['Brown rice', '45 minutes'], ['Quinoa', '15 minutes, rinse first'], ['Barley', 'Great in soup'], ['Bulgur', 'Just soak'], ['Farro', 'Nutty, chewy'], ['Whole-wheat pasta', ''], ['Popcorn', 'Yes, it counts']]]]);
  food('safeweightloss', 'Safe Weight Loss', 'scale', Z.g, 'About 0.5 to 1 kg a week.', 'What sensible weight loss looks like.',
    'Talk to a doctor before big changes.', [['Basics', [['Pace', '0.5 to 1 kg (1 to 2 lb) a week'], ['Deficit', 'About 500 calories a day'], ['Protein', 'Keeps you full and protects muscle'], ['Strength training', '2 to 3 times a week'], ['Sleep', 'Poor sleep makes you hungrier'], ['Plateaus', 'Normal; check portions and be patient']]]]);

  K('healthyweight', 'Healthy Weight Range', 'scale', Z.g, '5 ft 7 in: 118 to 159 lb.', 'The weight range for a healthy BMI at your height.',
    'BMI 18.5 to 24.9. A rough guide only; it ignores muscle.', f('ft', 'Height (feet)', 5) + f('in', 'Inches', 7),
    R('lo', 'From') + M('hi', 'To'), `function go() { const m = (v('ft') * 12 + v('in')) * 0.0254; if (!m) return; put('lo', num(18.5 * m * m * 2.2046, 0) + ' lb (' + num(18.5 * m * m, 0) + ' kg)'); put('hi', num(24.9 * m * m * 2.2046, 0) + ' lb (' + num(24.9 * m * m, 0) + ' kg)'); }`);
  K('waisthip', 'Waist-to-Hip Ratio', 'ruler', Z.o, '0.82: lower risk.', 'Your waist-to-hip ratio and what it suggests about heart risk.',
    'Measure waist at the narrowest, hips at the widest.', f('w', 'Waist', 32) + f('h', 'Hips', 39) + f('s', 'Sex', 'f', o([['f', 'Female'], ['m', 'Male']])),
    M('r', 'Ratio') + R('k', 'Risk'), `function go() { if (!v('h')) return; const r = v('w') / v('h'), cut = $('s').value === 'f' ? 0.85 : 0.9; put('r', num(r, 2)); put('k', r < cut ? 'Lower' : 'Higher'); }`);
  K('drinkcalories', 'Calories in Drinks', 'coffee', Z.br, 'A latte a day: 69,000 a year.', 'How many calories your regular drinks add up to.',
    '', f('d', 'Drink', '190', o([['190', 'Latte (16 oz)'], ['250', 'Mocha (16 oz)'], ['140', 'Soda (12 oz can)'], ['110', 'Orange juice (8 oz)'], ['125', 'Glass of wine (5 oz)'], ['150', 'Beer (12 oz)'], ['300', 'Frappé (16 oz)'], ['200', 'Smoothie (12 oz)']])) + f('n', 'How many a week', 7),
    R('w', 'A week') + M('y', 'A year') + R('lb', 'About'), `function go() { const w = +$('d').value * v('n'); put('w', num(w, 0)); put('y', num(w * 52, 0)); put('lb', num(w * 52 / 3500, 1) + ' lb of body fat'); }`);
  K('fertilewindow', 'Fertile Window', 'calendar', Z.p, 'Most fertile: day 12 to 16.', 'An estimate of your fertile days from your last period. Not birth control.',
    'Estimate only. Cycles vary.', f('l', 'First day of last period', D(-10), DATE, true) + f('c', 'Cycle length (days)', 28),
    R('s', 'Fertile from') + R('e', 'To') + M('ov', 'Likely ovulation'), dd + `
function go() { const l = day('l'); if (!l) return; const c = v('c') || 28, ov = new Date(l); ov.setDate(ov.getDate() + c - 14); const s = new Date(ov); s.setDate(s.getDate() - 5); const e = new Date(ov); e.setDate(e.getDate() + 1); put('s', fmt(s)); put('e', fmt(e)); put('ov', fmt(ov)); }`);
  K('rowsplit', 'Rowing Split', 'timer', Z.b, '2,000 m in 8:00 = 2:00/500 m.', 'Your rowing pace per 500 metres from a distance and time.',
    '', f('d', 'Metres', 2000) + f('m', 'Minutes', 8) + f('s', 'Seconds', 0),
    M('p', 'Split (/500 m)') + R('w', 'Approx. watts'), `function go() { const t = v('m') * 60 + v('s'); if (!t || !v('d')) return; const sp = t / v('d') * 500, pace = sp / 500; put('p', Math.floor(sp / 60) + ':' + String(Math.round(sp % 60)).padStart(2, '0')); put('w', num(2.8 / Math.pow(pace, 3), 0)); }`);
  K('treadmillpace', 'Treadmill Pace', 'gauge', Z.r, '6.0 mph = 10:00 a mile.', 'Turn treadmill speed into pace per mile and per km.',
    '', f('s', 'Speed', 6) + f('u', 'Unit', 'mph', o([['mph', 'mph'], ['kph', 'km/h']])),
    M('mi', 'Per mile') + R('km', 'Per km') + R('5k', '5K time'), `function go() { const mph = $('u').value === 'mph' ? v('s') : v('s') / 1.609; if (!mph) return; const t = (x) => Math.floor(x / 60) + ':' + String(Math.round(x % 60)).padStart(2, '0'), mi = 3600 / mph, km = mi / 1.609; put('mi', t(mi)); put('km', t(km)); put('5k', t(km * 5)); }`);
  K('dosetimes', 'Dose Times', 'pill', Z.t, 'Every 6 hours from 7 am.', 'When to take a medicine that’s due every few hours.',
    'Follow the label or your doctor.', f('st', 'First dose', '07:00', 'type="time"') + f('e', 'Every (hours)', 6) + f('n', 'Doses a day', 4),
    M('t', 'Times'), `function go() { const [h, m] = ($('st').value || '07:00').split(':').map(Number), out = []; for (let i = 0; i < Math.min(v('n'), 24); i++) { const d = new Date(2000, 0, 1, h, m + i * v('e') * 60); out.push(d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); } put('t', out.join(', ')); }`);
  K('leanmass', 'Lean Body Mass', 'scale', Z.i, '160 lb at 25% fat: 120 lb lean.', 'Your lean mass (everything but fat) from weight and body fat %.',
    '', f('w', 'Weight (lb or kg)', 160) + f('b', 'Body fat %', 25),
    M('l', 'Lean mass') + R('f', 'Fat mass'), `function go() { const f = v('w') * v('b') / 100; put('l', num(v('w') - f, 1)); put('f', num(f, 1)); }`);
  K('sweatrate', 'Sweat Rate', 'droplets', Z.b, 'Lost 1 lb in an hour: drink 16 oz.', 'How much fluid you lose per hour of exercise, so you know how much to drink.',
    'Weigh before and after a workout, no clothes, towel dry.', f('a', 'Weight before (lb)', 170) + f('b', 'Weight after (lb)', 169) + f('d', 'Drank during (oz)', 8) + f('m', 'Minutes', 60),
    M('r', 'Sweat rate') + R('t', 'Drink about'), `function go() { if (!v('m')) return; const oz = ((v('a') - v('b')) * 16 + v('d')) / v('m') * 60; put('r', num(oz, 0) + ' oz an hour'); put('t', num(oz * 0.75, 0) + ' to ' + num(oz, 0) + ' oz an hour'); }`);
  K('stepstocals', 'Steps to Calories', 'footprints', Z.g, '10,000 steps: about 400 kcal.', 'A rough estimate of calories burned by walking a number of steps.',
    'Estimate based on body weight.', f('s', 'Steps', 10000) + f('w', 'Weight (lb)', 160),
    M('c', 'Calories') + R('mi', 'Distance'), `function go() { const mi = v('s') / 2100; put('c', num(mi * v('w') * 0.53, 0) + ' kcal'); put('mi', num(mi, 1) + ' miles (' + num(mi * 1.609, 1) + ' km)'); }`);
  K('proteinneed', 'Daily Protein Need', 'utensils', Z.r, '150 lb active: 82 to 109 g.', 'How much protein you might aim for in a day.',
    '', f('w', 'Weight (lb)', 150) + f('a', 'Activity', '1.0', o([['0.8', 'Not very active'], ['1.0', 'Active'], ['1.3', 'Lifting weights'], ['1.6', 'Building muscle hard']])),
    M('p', 'Protein a day') + R('m', 'Per meal (3 meals)'), `function go() { const kg = v('w') / 2.2046, a = +$('a').value, lo = kg * a, hi = kg * (a + 0.4); put('p', num(lo, 0) + ' to ' + num(hi, 0) + ' g'); put('m', num(lo / 3, 0) + ' to ' + num(hi / 3, 0) + ' g'); }`);
  K('ovenkcal', 'Calories Per Serving', 'utensils', Z.y, 'Whole dish 2,400 kcal / 6.', 'Divide a recipe’s total calories into servings.',
    'Add up calories from each ingredient’s label.', f('t', 'Total calories', 2400) + f('s', 'Servings', 6),
    M('c', 'Per serving'), `function go() { put('c', v('s') ? num(v('t') / v('s'), 0) + ' kcal' : '–'); }`);

  return list;
}
