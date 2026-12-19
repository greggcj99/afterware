// Shelf, part nineteen: around the house (kitchen and cooking).
import { records, checklist, numlog, ref, picker } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf19(doc) {
  const { list, A } = shelfOf(doc);

  A('kitchenreset', 'home', 'Kitchen Reset', 'sparkles', '#0e7490', 'Ten minutes before bed.',
    'A short list to reset the kitchen every night, so mornings start clean. Uncheck everything to start again.',
    'kitchen reset nightly clean up routine dishes counters before bed tidy',
    checklist({ key: 'kitchenreset', title: 'Kitchen Reset', sub: 'Every night, about ten minutes.', sections: [
      ['Tonight', ['Load or run the dishwasher', 'Hand-wash the big pots', 'Wipe the counters', 'Wipe the stovetop', 'Put food away', 'Take out trash if full', 'Set up the coffee maker']]] }));

  A('dishwasher', 'home', 'Dishwasher: Clean or Dirty?', 'droplets', '#2f6fe4', 'Clean. Ran at 9:40 pm.',
    'One big sign that says whether the dishes in the dishwasher are clean or dirty, and when it last ran.',
    'dishwasher clean or dirty sign status magnet dishes kitchen ran',
    {
      css: '.big{text-align:center;padding:36px 16px;margin-top:18px}.big b{display:block;font:600 52px/1.1 var(--serif);margin:8px 0}.cl b{color:#3f7d3a}.dt b{color:#b8441f}',
      body: '<h1>Dishwasher</h1><div class="card big" id="c"><span class="mute">The dishes are</span><b id="st"></b><span class="mute" id="at"></span></div><button class="primary" id="ran" style="width:100%;margin-top:14px">I just ran it</button><button id="emp" style="width:100%;margin-top:10px">I emptied it</button>',
      js: `let s = load('dishwasher', { clean: false, at: 0 });
function show() { $('st').textContent = s.clean ? 'Clean' : 'Dirty'; $('c').className = 'card big ' + (s.clean ? 'cl' : 'dt'); $('at').textContent = s.at ? (s.clean ? 'Ran ' : 'Emptied ') + short(s.at) + ', ' + new Date(s.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Load away'; }
$('ran').onclick = () => { s = { clean: true, at: Date.now() }; keep('dishwasher', s); show(); };
$('emp').onclick = () => { s = { clean: false, at: Date.now() }; keep('dishwasher', s); show(); };
show();`,
    });

  A('weeknightdinners', 'home', 'Weeknight Dinners', 'utensils', '#d93f4c', 'Tacos. Again. Nobody minds.',
    'Your quick dinners for busy nights. Tap and it picks one, never the same as the last few.',
    'weeknight dinner ideas quick easy meals random picker what to cook tonight',
    picker({ key: 'weeknightdinners', title: 'Weeknight Dinners', sub: 'The quick ones. Tap to pick.', button: 'What’s for dinner?', placeholder: 'Add a dinner', items: ['Tacos', 'Pasta with jarred sauce', 'Stir-fry', 'Breakfast for dinner', 'Sheet-pan chicken and veg', 'Quesadillas', 'Soup and grilled cheese', 'Fried rice', 'Baked potatoes', 'Burgers'] }));

  A('breakfastideas', 'home', 'Breakfast Ideas', 'coffee', '#ca8a04', 'Overnight oats, made last night.',
    'Breakfast ideas beyond toast. Tap for one, add your own.',
    'breakfast ideas morning meals random picker oats eggs pancakes',
    picker({ key: 'breakfastideas', title: 'Breakfast Ideas', sub: 'Tap for one.', button: 'Pick breakfast', placeholder: 'Add a breakfast', items: ['Overnight oats', 'Scrambled eggs on toast', 'Yogurt, granola and fruit', 'Pancakes', 'Breakfast burrito', 'Smoothie', 'Avocado toast', 'Peanut butter banana toast', 'Egg muffins', 'French toast'] }));

  A('slowcooker', 'home', 'Slow Cooker Times', 'clock', '#7c5a3a', 'Pot roast: 8 hours on low.',
    'Rough slow cooker times on low and high for common dishes.',
    'slow cooker crock pot times low high hours pot roast chili pulled pork',
    ref({ title: 'Slow Cooker Times', sub: 'Low · High.', note: 'Every cooker runs a little different. Keep the lid on.', sections: [
      ['Meat', [['Pot roast (3 lb)', '8–10 h · 5–6 h'], ['Pulled pork', '8–10 h · 5–6 h'], ['Chicken breasts', '4–6 h · 2–3 h'], ['Chicken thighs', '5–7 h · 3–4 h'], ['Beef stew', '8 h · 4–5 h']]],
      ['Other', [['Chili', '6–8 h · 3–4 h'], ['Soup', '6–8 h · 3–4 h'], ['Dried beans (soaked)', '8 h · 4 h'], ['Mac and cheese', '2–3 h · not on high']]]] }));

  A('airfryer', 'home', 'Air Fryer Times', 'flame', '#ea7a24', 'Frozen fries: 15 min at 400°F.',
    'Air fryer times and temperatures for everyday foods. Shake the basket halfway.',
    'air fryer times temperatures fries wings chicken frozen food cooking chart',
    ref({ title: 'Air Fryer Times', sub: 'Preheated, shake halfway.', note: 'Check chicken reaches 165°F inside.', sections: [
      ['Frozen', [['Fries', '400°F · 15–18 min'], ['Chicken nuggets', '400°F · 8–10 min'], ['Fish sticks', '390°F · 8–10 min'], ['Pizza rolls', '380°F · 6–8 min']]],
      ['Fresh', [['Chicken wings', '380°F · 22–25 min'], ['Chicken thighs', '380°F · 18–22 min'], ['Salmon', '400°F · 8–10 min'], ['Broccoli', '375°F · 8–10 min'], ['Potato wedges', '400°F · 18–20 min'], ['Bacon', '350°F · 8–10 min']]]] }));

  A('grains', 'home', 'Rice and Grains', 'scale', '#ca8a04', '1 cup rice, 2 cups water.',
    'Water ratios and cooking times for rice, quinoa, oats and other grains.',
    'rice grains water ratio quinoa oats couscous barley cooking time how much water',
    ref({ title: 'Rice and Grains', sub: 'Grain : water · time.', sections: [
      ['Rice', [['White rice', '1 : 2 · 18 min'], ['Brown rice', '1 : 2½ · 45 min'], ['Basmati', '1 : 1½ · 15 min'], ['Jasmine', '1 : 1¼ · 15 min']]],
      ['Other grains', [['Quinoa', '1 : 2 · 15 min'], ['Couscous', '1 : 1¼ · 5 min off heat'], ['Rolled oats', '1 : 2 · 5 min'], ['Pearl barley', '1 : 3 · 30 min'], ['Bulgur', '1 : 2 · 12 min'], ['Farro', '1 : 3 · 25 min']]]] }));

  A('pastaportions', 'home', 'Pasta Portions', 'utensils', '#c2417a', '4 people: about 1 lb.',
    'How much dry pasta to cook for a number of people, and how much water to boil.',
    'pasta portions how much pasta per person dry spaghetti serving water grams ounces',
    calc('pastaportions', 'Pasta Portions', 'About 3½ oz (100 g) dry per person for a main.',
      f('n', 'People', 4) + f('k', 'Serving', '', o([['100', 'Main course'], ['60', 'Side or kids'], ['130', 'Very hungry']])),
      R('g', 'Grams') + R('w', 'Water to boil') + M('oz', 'Dry pasta'),
      `function go() { const g = v('n') * +$('k').value; put('g', num(g, 0) + ' g'); put('oz', num(g / 28.35, 1) + ' oz'); put('w', num(Math.max(2, g / 100), 1) + ' quarts'); }`));

  A('canning', 'home', 'Canning Log', 'package', '#3f7d3a', '12 jars of peach jam.',
    'What you canned or preserved, how many jars and when, so you eat the oldest first.',
    'canning log preserving jars jam pickles batch date pantry',
    records({ key: 'canning', title: 'Canning Log', fields: [['n', 'What, e.g. Peach jam'], ['d', 'Date', 'date'], ['q', 'Jars', 'number', ' jars']], sort: { k: 'd' }, count: '# batches, oldest first', empty: 'Log a batch.',
      seed: [{ n: 'Dill pickles', d: D(-120), q: 8 }, { n: 'Peach jam', d: D(-90), q: 12 }, { n: 'Tomato sauce', d: D(-60), q: 10 }] }));

  A('fridgeclean', 'home', 'Fridge Clean-Out', 'package', '#0e7490', 'Before the big grocery run.',
    'A quick fridge clean-out before you shop: toss, wipe and restock in order.',
    'fridge clean out refrigerator cleaning checklist expired food shelves',
    checklist({ key: 'fridgeclean', title: 'Fridge Clean-Out', sub: 'Do it the night before shopping.', sections: [
      ['Toss', ['Expired sauces and dressings', 'Old leftovers', 'Wilted veg', 'Sour milk']],
      ['Clean', ['Wipe shelves', 'Wash the drawers', 'Wipe door seals', 'Fresh baking soda box']],
      ['Restock', ['Note what ran out', 'Oldest food to the front']]] }));

  A('pansizes', 'home', 'Baking Pan Sizes', 'cake', '#b45309', 'Swap a 9×13 for two 8-inch rounds.',
    'Swap one baking pan for another. Compares the pan areas so you can scale the recipe or pick a pan that holds the same batter.',
    'baking pan size conversion swap 9x13 8 inch round square loaf cake pan area',
    calc('pansizes', 'Baking Pan Sizes', '',
      f('a', 'Recipe pan', '', o([['117', '9×13 in'], ['64', '8×8 in'], ['81', '9×9 in'], ['50', '8 in round'], ['64', '9 in round'], ['41', 'Loaf 9×5 in'], ['154', 'Half sheet 18×13 in']])) +
      f('b', 'Your pan', '', o([['64', '9 in round'], ['50', '8 in round'], ['117', '9×13 in'], ['64', '8×8 in'], ['81', '9×9 in'], ['41', 'Loaf 9×5 in'], ['154', 'Half sheet 18×13 in']])) + f('n', 'How many of your pan', 2, undefined, true),
      R('ar', 'Area (sq in)') + M('x', 'Scale the recipe by'),
      `function go() { const a = +$('a').value, b = +$('b').value * v('n'); put('ar', a + ' vs ' + b); put('x', num(b / a, 2) + '×'); }`));

  A('cocktails', 'home', 'Classic Cocktails', 'sparkles', '#6550e8', 'Margarita: 2, 1, ¾.',
    'Recipes for classic cocktails, in simple parts you can remember.',
    'cocktails recipes classic drinks margarita old fashioned mojito martini bar',
    ref({ title: 'Classic Cocktails', sub: 'In ounces.', note: 'Please drink responsibly.', sections: [
      ['Shaken', [['Margarita', '2 tequila, 1 lime, ¾ orange liqueur'], ['Daiquiri', '2 rum, 1 lime, ¾ simple syrup'], ['Whiskey Sour', '2 whiskey, ¾ lemon, ¾ simple syrup'], ['Cosmopolitan', '1½ vodka, 1 cranberry, ¾ orange liqueur, ½ lime']]],
      ['Stirred or built', [['Old Fashioned', '2 bourbon, 1 sugar cube, 2 dashes bitters'], ['Martini', '2½ gin, ½ dry vermouth'], ['Negroni', '1 gin, 1 Campari, 1 sweet vermouth'], ['Mojito', '2 rum, 1 lime, 2 tsp sugar, mint, soda'], ['Moscow Mule', '2 vodka, ½ lime, ginger beer']]]] }));

  A('mocktails', 'home', 'Mocktails', 'droplet', '#c2417a', 'Fizzy, no alcohol.',
    'Easy alcohol-free drinks for parties and weeknights.',
    'mocktails non alcoholic drinks virgin sober party recipes soda',
    ref({ title: 'Mocktails', sub: 'All alcohol-free.', sections: [
      ['Easy', [['Virgin mojito', 'Lime, mint, sugar, soda water'], ['Shirley Temple', 'Ginger ale, grenadine, cherry'], ['Arnold Palmer', 'Half iced tea, half lemonade'], ['Cranberry fizz', 'Cranberry juice, lime, sparkling water'], ['Ginger lime cooler', 'Ginger beer, lime, mint'], ['Cucumber spritz', 'Cucumber, lemon, tonic']]]] }));

  A('smoothies', 'home', 'Smoothie Recipes', 'apple', '#3f7d3a', 'Banana, berries, yogurt, milk.',
    'Simple smoothie recipes with what you probably have. Blend with ice.',
    'smoothie recipes blender fruit breakfast drinks banana berry green',
    ref({ title: 'Smoothie Recipes', sub: 'Each makes one big glass.', sections: [
      ['Fruit', [['Berry', '1 banana, 1 cup berries, ½ cup yogurt, ½ cup milk'], ['Tropical', 'Mango, pineapple, banana, orange juice'], ['Strawberry banana', '1 cup strawberries, 1 banana, milk']]],
      ['Filling', [['Peanut butter', 'Banana, 1 tbsp peanut butter, oats, milk'], ['Green', 'Spinach, banana, pineapple, water'], ['Coffee', 'Cold coffee, banana, oats, milk']]]] }));

  A('coffeebeans', 'home', 'Coffee Beans', 'coffee', '#7c5a3a', 'The Ethiopian one was great.',
    'Coffee beans you’ve tried, where from, and how much you liked them.',
    'coffee beans log roaster rating tasting notes favourite brew',
    records({ key: 'coffeebeans', title: 'Coffee Beans', fields: [['n', 'Beans'], ['w', 'Roaster or shop'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# coffees tried', empty: 'Add a coffee.',
      seed: [{ n: 'Ethiopia Yirgacheffe', w: 'Corner roaster', r: 5 }, { n: 'House blend', w: 'Grocery store', r: 3 }, { n: 'Colombia decaf', w: 'Online', r: 4 }] }));

  A('teatimes', 'home', 'Tea Steeping', 'coffee', '#3f7d3a', 'Green tea: 3 min, not boiling.',
    'Water temperature and steeping time for each kind of tea, so it isn’t bitter.',
    'tea steeping time water temperature green black herbal oolong brew',
    ref({ title: 'Tea Steeping', sub: 'Water · time.', sections: [
      ['Tea', [['Black', 'Boiling · 3–5 min'], ['Green', '175°F / 80°C · 2–3 min'], ['White', '175°F / 80°C · 4–5 min'], ['Oolong', '195°F / 90°C · 3–5 min'], ['Herbal', 'Boiling · 5–7 min'], ['Rooibos', 'Boiling · 5–6 min']]]] }));

  A('castiron', 'home', 'Cast Iron Care', 'flame', '#23201b', 'Dry it on the stove.',
    'How to clean, dry and season a cast iron pan so it lasts forever.',
    'cast iron care seasoning skillet cleaning rust pan oil',
    ref({ title: 'Cast Iron Care', sub: 'It’s tougher than you think.', sections: [
      ['After cooking', [['Clean', 'Hot water and a brush. A little soap is fine.'], ['Stuck food', 'Scrub with coarse salt.'], ['Dry', 'Heat on the stove for a minute.'], ['Oil', 'Rub in a few drops of oil while warm.']]],
      ['Fixes', [['Rust', 'Scrub it off, then re-season.'], ['Re-season', 'Thin oil all over, bake upside down at 450°F for 1 hour.'], ['Avoid', 'Soaking it, or the dishwasher.']]]] }));

  A('herbguide', 'home', 'Herb Growing', 'sprout', '#3f7d3a', 'Basil wants sun and warmth.',
    'How to grow common kitchen herbs: sun, water and tips.',
    'herbs growing guide basil mint parsley rosemary windowsill garden care',
    ref({ title: 'Herb Growing', sub: 'Sun · water · tip.', sections: [
      ['Herbs', [['Basil', 'Full sun · keep moist · pinch the flowers'], ['Mint', 'Part sun · moist · grow in a pot, it spreads'], ['Parsley', 'Sun or part shade · moist'], ['Rosemary', 'Full sun · let it dry out'], ['Thyme', 'Full sun · dry side'], ['Chives', 'Sun · moist · comes back every year'], ['Cilantro', 'Cool weather · bolts in heat']]]] }));

  A('storeaisles', 'home', 'Store Aisles', 'shopping-cart', '#2f6fe4', 'Coffee is in aisle 7.',
    'Where things are in your usual store, grouped by aisle, so the trip goes in order.',
    'grocery store aisles map where things are layout shopping route',
    records({ key: 'storeaisles', title: 'Store Aisles', fields: [['n', 'Item'], ['a', 'Aisle']], group: 'a', sort: { k: 'a' }, count: '# items mapped', empty: 'Add an item and its aisle.',
      seed: [{ n: 'Coffee', a: 'Aisle 7' }, { n: 'Tea', a: 'Aisle 7' }, { n: 'Rice', a: 'Aisle 4' }, { n: 'Canned beans', a: 'Aisle 4' }, { n: 'Batteries', a: 'Aisle 12' }] }));

  A('bulkbuys', 'home', 'Bulk Buys', 'package', '#7c5a3a', 'Paper towels: every 6 weeks.',
    'What you buy in bulk, the price, and when you last bought it, so you know when to stock up.',
    'bulk buys warehouse club costco stock up price last bought paper towels',
    records({ key: 'bulkbuys', title: 'Bulk Buys', fields: [['n', 'Item'], ['d', 'Last bought', 'date'], ['p', 'Price', 'money']], sort: { k: 'd' }, right: 'p', count: '# items', empty: 'Add something you buy in bulk.',
      seed: [{ n: 'Paper towels', d: D(-40), p: 22.99 }, { n: 'Coffee (3 lb)', d: D(-20), p: 18.49 }, { n: 'Dog food', d: D(-10), p: 49.99 }] }));

  A('pantryinventory', 'home', 'Pantry Count', 'list-checks', '#ca8a04', '3 cans of tomatoes left.',
    'How many of each thing you have in the pantry. Tap + or − as you use or buy.',
    'pantry count inventory cans stock how many left kitchen cupboard',
    {
      css: '.r{display:flex;align-items:center;gap:10px;padding:10px 14px}.r span{flex:1}.r b{min-width:28px;text-align:center;font-size:20px}.r button{min-width:44px}.low b{color:#b8441f}',
      body: '<h1>Pantry Count</h1><div class="mute">Red means 1 or none left.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Add an item"><button class="primary">Add</button></form>',
      js: `let s = load('pantryinventory', [['Canned tomatoes', 3], ['Pasta', 4], ['Rice', 1], ['Black beans', 2], ['Peanut butter', 1]]);
function render() { $('list').innerHTML = s.map(([n, c], i) => '<div class="card r' + (c < 2 ? ' low' : '') + '"><span>' + esc(n) + '</span><button data-d="' + i + '" aria-label="One less">−</button><b>' + c + '</b><button data-u="' + i + '" aria-label="One more">+</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join(''); }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d) s[d.d][1] = Math.max(0, s[d.d][1] - 1); if (d.u) s[d.u][1]++; if (d.x && confirm('Remove ' + s[d.x][0] + '?')) s.splice(d.x, 1); keep('pantryinventory', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push([n, 1]); $('n').value = ''; keep('pantryinventory', s); render(); };
render();`,
    });

  A('dinnerguests', 'home', 'Dinner Guests', 'users', '#c2417a', 'Sam is vegetarian. No nuts for Jo.',
    'Allergies and food likes for friends and family, so cooking for them is easy.',
    'dinner guests allergies food preferences vegetarian dislikes friends family cooking',
    records({ key: 'dinnerguests', title: 'Dinner Guests', fields: [['n', 'Name'], ['a', 'Allergies or diet'], ['l', 'Loves or hates']], sort: { k: 'n' }, count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Sam', a: 'Vegetarian', l: 'Loves spicy food' }, { n: 'Jo', a: 'Tree nut allergy', l: '' }, { n: 'Grandpa', a: 'Low salt', l: 'Hates cilantro' }] }));

  A('bakingtemps', 'home', 'Is It Done?', 'thermometer', '#b45309', 'Bread is done at 190°F.',
    'How to tell when bread, cakes, cookies and more are done, by temperature and by look.',
    'baking doneness bread temperature cake done toothpick cookies brownies cheesecake',
    ref({ title: 'Is It Done?', sub: 'Inside temperature · or the look.', sections: [
      ['Baking', [['Bread (yeast)', '190–200°F · hollow when tapped'], ['Cake', '205–210°F · toothpick comes out clean'], ['Brownies', 'A few moist crumbs on a toothpick'], ['Cookies', 'Edges set, middles soft'], ['Cheesecake', '150°F · wobbles a little in the middle'], ['Custard', '170–175°F']]]] }));

  A('measureequiv', 'home', 'Kitchen Equivalents', 'scale', '#4338ca', '3 teaspoons in a tablespoon.',
    'Spoons, cups, pints and sticks of butter: the kitchen measures that add up to each other.',
    'kitchen equivalents teaspoons tablespoons cups pints quarts butter sticks measures',
    ref({ title: 'Kitchen Equivalents', sub: 'US measures.', sections: [
      ['Spoons and cups', [['1 tablespoon', '3 teaspoons'], ['¼ cup', '4 tablespoons'], ['⅓ cup', '5 tbsp + 1 tsp'], ['1 cup', '16 tablespoons · 8 fl oz']]],
      ['Bigger', [['1 pint', '2 cups'], ['1 quart', '2 pints · 4 cups'], ['1 gallon', '4 quarts']]],
      ['Butter', [['1 stick', '½ cup · 8 tbsp · 113 g'], ['1 pound', '4 sticks · 2 cups']]]] }));

  A('pizzadough', 'home', 'Pizza Dough', 'cake', '#d93f4c', '3 pizzas: 500 g flour.',
    'Pizza dough amounts for any number of pizzas: flour, water, salt and yeast.',
    'pizza dough recipe calculator flour water yeast salt hydration homemade',
    calc('pizzadough', 'Pizza Dough', 'About 250 g per 12-inch pizza.',
      f('n', 'Pizzas', 3) + f('h', 'Water (%)', 65),
      R('fl', 'Flour') + R('wa', 'Water') + R('sa', 'Salt') + R('ye', 'Instant yeast') + M('tot', 'Total dough'),
      `function go() { const tot = v('n') * 250, fl = tot / (1 + v('h') / 100 + 0.03); put('fl', num(fl, 0) + ' g'); put('wa', num(fl * v('h') / 100, 0) + ' g'); put('sa', num(fl * 0.025, 0) + ' g'); put('ye', num(fl * 0.005, 1) + ' g'); put('tot', num(tot, 0) + ' g'); }`));

  A('cookiemix', 'home', 'Cookie Swap', 'gift', '#c2417a', '6 people × 2 dozen each.',
    'Plan a cookie swap: who is bringing what kind, and how many dozen.',
    'cookie swap exchange holiday baking who brings what dozen party',
    records({ key: 'cookiemix', title: 'Cookie Swap', fields: [['n', 'Who'], ['c', 'Cookie'], ['q', 'Dozen', 'number', ' dozen']], count: '# bakers', empty: 'Add a baker.',
      seed: [{ n: 'Ana', c: 'Gingerbread', q: 2 }, { n: 'Ben', c: 'Sugar cookies', q: 2 }, { n: 'Cara', c: 'Snickerdoodles', q: 3 }] }));

  A('foodbudgetmeals', 'home', 'Cheap Meals', 'piggy-bank', '#3f7d3a', 'Beans and rice, about $1 a serving.',
    'Filling meals that cost little to make. Tap for one.',
    'cheap meals budget dinners inexpensive recipes low cost frugal ideas',
    picker({ key: 'foodbudgetmeals', title: 'Cheap Meals', sub: 'Filling and cheap. Tap for one.', button: 'Pick a cheap meal', placeholder: 'Add a meal', items: ['Beans and rice', 'Lentil soup', 'Pasta e fagioli', 'Egg fried rice', 'Baked potatoes with toppings', 'Chili', 'Pancakes', 'Veggie curry', 'Tuna pasta', 'Black bean tacos'] }));

  A('sheetpan', 'home', 'Sheet Pan Dinners', 'utensils', '#ea7a24', 'One pan, 425°F, 25 minutes.',
    'Sheet pan dinner combos with the time and temperature. One pan to wash.',
    'sheet pan dinners one pan meals oven roast chicken sausage vegetables easy',
    ref({ title: 'Sheet Pan Dinners', sub: 'Toss with oil, salt, pepper.', sections: [
      ['425°F', [['Chicken thighs, potatoes, carrots', '35–40 min'], ['Sausage, peppers, onions', '25 min'], ['Salmon and asparagus', '12–15 min'], ['Chickpeas, sweet potato, broccoli', '30 min']]],
      ['400°F', [['Shrimp fajitas', '10–12 min'], ['Gnocchi and veg', '20–25 min'], ['Chicken breast and green beans', '20–25 min']]]] }));

  A('foodstorage', 'home', 'Freezer Guide', 'package', '#0e7490', 'Bread keeps 3 months frozen.',
    'How long foods keep in the freezer, and what doesn’t freeze well.',
    'freezer guide how long frozen food keeps freeze meat bread soup',
    ref({ title: 'Freezer Guide', sub: 'Best quality at 0°F / −18°C.', note: 'Frozen food stays safe longer, but the quality drops.', sections: [
      ['Keeps', [['Raw chicken', '9–12 months'], ['Raw steak', '6–12 months'], ['Ground meat', '3–4 months'], ['Cooked leftovers', '2–3 months'], ['Bread', '3 months'], ['Soup', '2–3 months'], ['Butter', '6–9 months']]],
      ['Doesn’t freeze well', [['Lettuce and cucumber', 'Turns to mush'], ['Mayonnaise', 'Separates'], ['Raw potatoes', 'Go grainy'], ['Eggs in the shell', 'Crack']]]] }));

  A('lunchprep', 'home', 'Work Lunches', 'briefcase', '#4338ca', 'Packed four, one to go.',
    'Plan the work lunches you’ll pack this week, and tick them off.',
    'work lunches packed lunch meal prep week plan office',
    records({ key: 'lunchprep', title: 'Work Lunches', fields: [['n', 'Lunch'], ['d', 'Day']], toggle: { k: 'done', on: 'Packed', note: 'Packed' }, count: '# lunches, % packed', empty: 'Add a lunch.',
      seed: [{ n: 'Chicken wrap', d: 'Mon' }, { n: 'Leftover chili', d: 'Tue' }, { n: 'Pasta salad', d: 'Wed' }, { n: 'Pasta salad', d: 'Thu' }, { n: 'Eat out', d: 'Fri' }] }));

  A('gardenharvest', 'home', 'Harvest Log', 'carrot', '#3f7d3a', '14 lb of tomatoes so far.',
    'What you picked from the garden and how much, with the season total.',
    'harvest log garden vegetables picked weight pounds tomatoes zucchini yield',
    records({ key: 'gardenharvest', title: 'Harvest Log', fields: [['n', 'Crop'], ['d', 'Date', 'date'], ['w', 'Weight', 'number', ' lb']], sort: { k: 'd', desc: true }, right: 'w', count: '# pickings', empty: 'Log a harvest.',
      seed: [{ n: 'Tomatoes', d: D(-2), w: 4 }, { n: 'Zucchini', d: D(-5), w: 3 }, { n: 'Green beans', d: D(-8), w: 1.5 }] }));

  A('veggiespacing', 'home', 'Vegetable Spacing', 'ruler', '#3f7d3a', 'Tomatoes 24 inches apart.',
    'How far apart to plant common vegetables, and how deep to sow the seed.',
    'vegetable spacing garden planting distance seed depth rows raised bed',
    ref({ title: 'Vegetable Spacing', sub: 'Apart · seed depth.', sections: [
      ['Big plants', [['Tomatoes', '24 in · transplant'], ['Peppers', '18 in · transplant'], ['Zucchini', '36 in · 1 in'], ['Cucumbers', '12 in on a trellis · 1 in']]],
      ['Small plants', [['Lettuce', '8 in · ¼ in'], ['Carrots', '2 in · ¼ in'], ['Radishes', '2 in · ½ in'], ['Beans', '4 in · 1 in'], ['Onions', '4 in · 1 in'], ['Spinach', '4 in · ½ in']]]] }));

  A('companionplants', 'home', 'Companion Planting', 'leaf', '#3f7d3a', 'Basil next to tomatoes.',
    'Which vegetables grow well together, and which to keep apart.',
    'companion planting garden good neighbours vegetables together apart',
    ref({ title: 'Companion Planting', sub: 'Good with · keep apart from.', note: 'Folk wisdom more than science, but a good start.', sections: [
      ['Plants', [['Tomatoes', 'Basil, carrots · not potatoes'], ['Beans', 'Corn, squash · not onions'], ['Carrots', 'Onions, lettuce · not dill'], ['Lettuce', 'Radishes, carrots'], ['Cucumbers', 'Beans, peas · not potatoes'], ['Squash', 'Corn, beans']]]] }));

  A('frostdates', 'home', 'Frost Dates', 'thermometer', '#0e7490', 'Last frost in 42 days.',
    'Your last spring and first fall frost dates, with a countdown to each.',
    'frost dates last frost first frost garden planting countdown',
    records({ key: 'frostdates', title: 'Frost Dates', sub: 'Look up the averages for your town.', fields: [['n', 'Which'], ['d', 'Date', 'date']], sort: { k: 'd' }, dueIn: 'd', count: '# dates', empty: 'Add a frost date.',
      seed: [{ n: 'Last spring frost', d: D(120) }, { n: 'First fall frost', d: D(290) }] }));

  A('gardenjournal', 'home', 'Garden Journal', 'notebook-pen', '#3f7d3a', 'Planted the peas today.',
    'A simple diary for the garden: what you planted, what came up, what worked.',
    'garden journal diary notes planting log what worked',
    records({ key: 'gardenjournal', title: 'Garden Journal', fields: [['n', 'What happened'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# notes', empty: 'Write a note.',
      seed: [{ n: 'Planted peas and radishes', d: D(-3) }, { n: 'Tomato seedlings up', d: D(-10) }, { n: 'Turned the compost', d: D(-14) }] }));

  A('poolcare', 'home', 'Pool Care Log', 'waves', '#0e7490', 'Chlorine 3, pH 7.4.',
    'Log pool water tests, chlorine and pH, and what you added.',
    'pool care log chlorine ph water test chemicals swimming pool maintenance',
    records({ key: 'poolcare', title: 'Pool Care Log', sub: 'Aim for chlorine 1–3 ppm, pH 7.2–7.6.', fields: [['d', 'Date', 'date'], ['c', 'Chlorine', 'number', ' ppm'], ['p', 'pH', 'number'], ['a', 'Added']], sort: { k: 'd', desc: true }, count: '# tests', empty: 'Log a test.',
      seed: [{ d: D(-1), c: 3, p: 7.4, a: '' }, { d: D(-4), c: 1, p: 7.8, a: 'Shock, pH down' }] }));

  return list;
}
