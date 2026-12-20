// Shelf, part thirty-six: around the house (kitchen know-how, supplies and home costs).
import { kit, Z } from './kit2.js';
import { f, o, R, M } from './kit.js';

export function shelf36(doc) {
  const { list, L, G, C, P, K } = kit(doc, 'home');

  L('mailtodo', 'Mail to Deal With', 'mail', Z.b, 'Jury form due Friday.', 'Letters and forms that need an answer, with the date they’re due.',
    [['n', 'What it is'], ['d', 'Due', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Dealt with' }, count: '# letters, % done' });

  C('householdbasics', 'Household Basics', 'shopping-cart', Z.o, 'Bin bags, foil, batteries.', 'Everyday things a home runs out of. Tick what you have.',
    'Untick when you run low.', [['Paper and plastic', ['Toilet paper', 'Paper towels', 'Tissues', 'Bin bags', 'Foil', 'Cling film', 'Freezer bags']], ['Cleaning', ['Dish soap', 'Dishwasher tablets', 'Laundry detergent', 'All-purpose spray', 'Sponges']], ['Odds and ends', ['Batteries (AA, AAA)', 'Light bulbs', 'Matches or lighter', 'Tape']]]);
  C('bathroomsupplies', 'Bathroom Supplies', 'droplets', Z.te, 'Toothpaste low.', 'Toiletries and bathroom stock, so nobody runs out.',
    'Untick when it runs low.', [['Daily', ['Toothpaste', 'Toothbrushes', 'Floss', 'Soap or body wash', 'Shampoo', 'Conditioner', 'Deodorant']], ['Stock', ['Razors', 'Cotton pads', 'Hand soap refill', 'Toilet cleaner', 'Spare toilet roll']], ['Medicine cabinet', ['Pain reliever', 'Plasters', 'Allergy tablets']]]);
  C('firstapartment', 'First Apartment', 'key', Z.g, 'Plunger. Buy the plunger.', 'What you need when you move into your first place.',
    'The things people forget.', [['Kitchen', ['Pots and a pan', 'Knife and cutting board', 'Plates, bowls, mugs, cutlery', 'Can opener', 'Dish rack', 'Tea towels']], ['Bathroom', ['Plunger', 'Shower curtain', 'Towels', 'Bath mat']], ['Home', ['Bed, sheets, pillows', 'Tool kit and tape measure', 'Flashlight', 'Extension cord', 'Vacuum or broom', 'Bin', 'First aid kit']]]);
  C('dorm', 'College Dorm', 'graduation-cap', Z.i, 'Shower caddy, long phone cable.', 'What to pack for a college dorm room.',
    'Check what’s allowed and talk to your roommate.', [['Bed', ['Twin XL sheets (2 sets)', 'Pillow and duvet', 'Mattress topper']], ['Room', ['Desk lamp', 'Power strip', 'Long phone cable', 'Hangers', 'Laundry bag', 'Storage bins']], ['Bathroom', ['Shower caddy', 'Shower shoes', 'Towels', 'Toiletries']], ['Other', ['Water bottle', 'Snacks', 'Basic medicines', 'Door stop']]]);
  C('sellhouse', 'Getting a House Ready to Sell', 'house', Z.am, 'Declutter, paint, fix, photograph.', 'Steps to get a home ready for listing and open houses.',
    'First impressions sell houses.', [['Before listing', ['Declutter every room', 'Pack away personal photos', 'Fix small repairs', 'Paint in neutral colours', 'Deep clean', 'Clean carpets']], ['Curb appeal', ['Mow and edge', 'Fresh mulch', 'Clean the front door', 'New doormat', 'Pots by the door']], ['Showing day', ['Open blinds, lights on', 'Beds made', 'Pets out', 'Bins empty', 'Counters clear']]]);
  C('mealprep', 'Meal Prep Sunday', 'utensils', Z.g, 'Grains, protein, chopped veg.', 'A Sunday routine to make weekday meals easy.',
    'About 2 hours for the week.', [['Plan', ['Pick 3 or 4 meals', 'Check what’s in the fridge', 'Shop']], ['Cook', ['A big pot of grains', 'Roast a tray of veg', 'Cook a protein (chicken, beans, tofu)', 'Make a sauce or dressing', 'Hard-boil eggs']], ['Pack', ['Wash and chop snacks', 'Portion lunches', 'Label with dates']]]);
  C('bedroomreset', 'Bedroom Reset', 'bed', Z.v, 'Fresh sheets and a clear floor.', 'A quick reset to make your bedroom calm again.',
    'About 30 minutes.', [['Reset', ['Clothes in the wash or away', 'Fresh sheets', 'Clear the bedside table', 'Take cups and plates out', 'Open the window for 10 minutes', 'Dust surfaces', 'Vacuum', 'Charge devices outside the room']]]);

  G('cookingoils', 'Cooking Oils', 'droplet', Z.y, 'Searing? Avocado oil.', 'Which oil for frying, roasting and dressings, with smoke points.',
    'Smoke point: where oil starts to burn.', [['High heat', [['Avocado oil', '520°F, searing and frying'], ['Peanut oil', '450°F, deep frying'], ['Canola oil', '400°F, all-purpose'], ['Refined coconut oil', '450°F']]],
      ['Medium heat', [['Olive oil', '375 to 405°F, roasting and sautéing'], ['Butter', '350°F, adds flavour'], ['Sesame oil (light)', '410°F']]],
      ['No heat', [['Extra virgin olive oil', 'Dressings, drizzling'], ['Toasted sesame oil', 'Finishing, a few drops'], ['Walnut oil', 'Dressings']]]]);
  G('cheeseguide', 'Cheese Guide', 'layout-grid', Z.y, 'Melting: mozzarella, Gruyère.', 'Which cheese for melting, grating, slicing and boards.',
    'Cheese for every job.', [['Melting', [['Mozzarella', 'Pizza, lasagna'], ['Gruyère', 'Fondue, grilled cheese'], ['Cheddar', 'Mac and cheese'], ['Monterey Jack', 'Quesadillas']]],
      ['Grating', [['Parmesan', 'Pasta, salads'], ['Pecorino', 'Saltier, Roman pastas']]], ['Crumbling', [['Feta', 'Salads'], ['Goat cheese', 'Salads, toast'], ['Blue cheese', 'Wings, steak']]], ['Boards', [['Brie', 'Soft'], ['Manchego', 'Firm'], ['Aged Gouda', 'Nutty']]]]);
  G('meatcuts', 'Meat Cuts', 'utensils', Z.r, 'Chuck: slow cook. Sirloin: grill.', 'Which cuts of beef and pork to cook fast and which to cook slow.',
    'Tough cuts love low and slow; tender cuts like high and fast.', [['Beef, fast', [['Ribeye', 'Grill or sear'], ['Sirloin', 'Grill'], ['Flank', 'Grill, slice thin across the grain'], ['Tenderloin', 'Roast or sear']]],
      ['Beef, slow', [['Chuck', 'Pot roast, stew'], ['Brisket', 'Smoke or braise'], ['Short ribs', 'Braise']]],
      ['Pork', [['Chops', 'Pan-fry or grill'], ['Tenderloin', 'Roast'], ['Shoulder (butt)', 'Pulled pork, slow'], ['Belly', 'Roast or braise']]]]);
  G('fishguide', 'Fish to Cook', 'waves', Z.t, 'Salmon: 12 to 15 min at 400°F.', 'Common fish, how they taste and how to cook them.',
    'Fish is done when it flakes easily.', [['Mild and flaky', [['Cod', 'Bake, fry, fish tacos'], ['Tilapia', 'Pan-fry'], ['Haddock', 'Fish and chips']]],
      ['Rich', [['Salmon', 'Bake 12 to 15 min at 400°F'], ['Trout', 'Pan-fry whole or fillets'], ['Mackerel', 'Grill']]],
      ['Meaty', [['Tuna steak', 'Sear, pink in the middle'], ['Swordfish', 'Grill'], ['Halibut', 'Bake or grill']]],
      ['Shellfish', [['Shrimp', '2 to 3 min a side, until pink'], ['Mussels', 'Steam until they open; throw out closed ones']]]]);
  G('pastashapes', 'Pasta Shapes', 'utensils', Z.o, 'Penne: chunky sauces.', 'Which pasta shape goes with which sauce.',
    'Match the shape to the sauce.', [['Long', [['Spaghetti', 'Tomato, oil, carbonara'], ['Linguine', 'Seafood, pesto'], ['Fettuccine', 'Cream sauces, Alfredo']]],
      ['Tubes', [['Penne', 'Chunky sauces, baked'], ['Rigatoni', 'Meat sauce, baked']]], ['Shapes', [['Fusilli', 'Pesto, pasta salad'], ['Farfalle', 'Light sauces, salads'], ['Orecchiette', 'Sausage and greens'], ['Shells', 'Mac and cheese']]],
      ['Small', [['Orzo', 'Soups, salads'], ['Ditalini', 'Minestrone']]]]);
  G('driedbeans', 'Dried Beans', 'leaf', Z.br, 'Chickpeas: soak, then 1½ to 2 hours.', 'Soaking and simmering times for dried beans.',
    'Soak overnight in plenty of water. Salt near the end.', [['Simmer times (soaked)', [['Black beans', '1 to 1½ hours'], ['Pinto beans', '1½ to 2 hours'], ['Kidney beans', '1½ hours, boil hard the first 10 min'], ['Chickpeas', '1½ to 2 hours'], ['Cannellini', '1 to 1½ hours']]],
      ['No soak needed', [['Lentils', '20 to 30 minutes'], ['Split peas', '45 minutes']]], ['Yield', [['1 cup dried', 'About 3 cups cooked']]]]);
  G('flourtypes', 'Flour Types', 'cake', Z.y, 'Bread flour: more protein, chewier.', 'Which flour to use for bread, cakes and pastry.',
    'More protein means chewier.', [['Flours', [['All-purpose', 'Most baking'], ['Bread flour', 'Bread and pizza, chewy'], ['Cake flour', 'Soft, light cakes'], ['Pastry flour', 'Tender pie crusts'], ['Self-rising', 'Has baking powder and salt'], ['Whole wheat', 'Nutty, heavier; mix half and half'], ['Almond flour', 'Gluten-free, moist']]],
      ['Make your own', [['Cake flour', '1 cup flour minus 2 tbsp, plus 2 tbsp cornstarch'], ['Self-rising', '1 cup flour + 1½ tsp baking powder + ¼ tsp salt']]]]);
  G('sugartypes', 'Sugar Types', 'cake', Z.p, 'Brown sugar: white plus molasses.', 'The different sugars and how to swap them.',
    'Sugar does more than sweeten.', [['Sugars', [['Granulated', 'Everyday baking'], ['Brown sugar', 'Chewy cookies, moist'], ['Powdered', 'Icing and dusting'], ['Caster (superfine)', 'Meringues, dissolves fast'], ['Honey', 'Use ¾ cup per cup of sugar, less liquid'], ['Maple syrup', 'Use ¾ cup per cup, less liquid']]],
      ['Make your own', [['Brown sugar', '1 cup sugar + 1 tbsp molasses'], ['Powdered', 'Blend 1 cup sugar + 1 tbsp cornstarch']]]]);
  G('apples', 'Apple Varieties', 'apple', Z.r, 'Baking? Granny Smith.', 'Which apples to eat fresh, bake or use for sauce.',
    'Mix two kinds in a pie.', [['Eating', [['Honeycrisp', 'Sweet, very crisp'], ['Fuji', 'Sweet, keeps well'], ['Gala', 'Mild, kids love it'], ['Pink Lady', 'Sweet-tart']]],
      ['Baking', [['Granny Smith', 'Tart, holds shape'], ['Braeburn', 'Holds shape, spicy'], ['Jonagold', 'Sweet, good for pies']]], ['Sauce', [['McIntosh', 'Breaks down soft'], ['Golden Delicious', 'Sweet, smooth sauce']]]]);
  G('potatoes', 'Potato Types', 'carrot', Z.br, 'Mash with Russets or Yukon Golds.', 'Which potato for mashing, roasting, salads and fries.',
    'Starchy is fluffy; waxy holds together.', [['Starchy', [['Russet', 'Baked, fries, fluffy mash']]], ['All-rounder', [['Yukon Gold', 'Mash, roast, soups'], ['Red-skinned', 'Roast, potato salad']]], ['Waxy', [['Fingerling', 'Roast whole'], ['New potatoes', 'Boil, salads']]], ['Sweet potatoes', [['Orange', 'Roast, mash, fries']]]]);
  G('coffeebrew', 'Coffee Brew Methods', 'coffee', Z.br, 'French press: coarse, 4 minutes.', 'Grind size, ratio and time for each way of making coffee.',
    'About 1 g coffee to 16 g water.', [['Methods', [['Drip machine', 'Medium grind, 2 tbsp per 6 oz'], ['French press', 'Coarse, steep 4 minutes'], ['Pour-over', 'Medium-fine, 3 minutes'], ['Espresso', 'Fine, 25 to 30 seconds'], ['Moka pot', 'Fine, low heat'], ['Cold brew', 'Coarse, 1 to 8 ratio, 12 to 18 hours in the fridge'], ['AeroPress', 'Fine-medium, 1 to 2 minutes']]]]);
  G('herbsdried', 'Fresh to Dried Herbs', 'leaf', Z.g, '1 tbsp fresh = 1 tsp dried.', 'How to swap fresh herbs for dried, and which to add when.',
    'Dried herbs are about 3 times stronger.', [['Swap', [['1 tablespoon fresh', '1 teaspoon dried'], ['1 clove garlic', '⅛ tsp garlic powder'], ['1 small onion', '1 tbsp onion powder'], ['1 tsp fresh ginger', '¼ tsp ground ginger']]],
      ['When to add', [['Dried herbs', 'Early, so they soften'], ['Hardy fresh (rosemary, thyme)', 'Early'], ['Soft fresh (basil, parsley, coriander)', 'At the end']]]]);
  G('potsandpans', 'Pots and Pans', 'utensils', Z.k, 'Eggs: nonstick. Steak: cast iron.', 'Which pan to use for what, and how to look after it.',
    'Pans for every job.', [['Pans', [['Nonstick', 'Eggs, pancakes, fish; low to medium heat'], ['Cast iron', 'Searing, cornbread, oven to stove'], ['Stainless steel', 'Browning, pan sauces'], ['Dutch oven', 'Stews, bread, braising'], ['Sheet pan', 'Roasting veg, cookies'], ['Saucepan', 'Rice, sauces, boiling eggs']]],
      ['Care', [['Nonstick', 'No metal tools, hand wash'], ['Stainless', 'Bar Keepers Friend for stains']]]]);
  G('kitchenknives', 'Kitchen Knives', 'scissors', Z.k, 'Chef’s knife does 90% of jobs.', 'Which knife for which job, and how to keep them sharp.',
    'Three good knives beat a block of twelve.', [['Knives', [['Chef’s knife', 'Chopping, slicing, most jobs'], ['Paring knife', 'Peeling, small jobs'], ['Bread knife', 'Bread, tomatoes'], ['Santoku', 'Thin slicing'], ['Boning knife', 'Meat off the bone']]],
      ['Care', [['Hone', 'Steel before each use'], ['Sharpen', 'Every few months'], ['Wash', 'By hand, dry right away'], ['Store', 'Block or magnet, not loose in a drawer']]]]);
  G('foodsafety', 'Food Safety', 'thermometer', Z.r, '2 hours out, then the fridge.', 'Simple rules for keeping food safe.',
    'Clean, separate, cook, chill.', [['Rules', [['2-hour rule', 'Food out over 2 hours (1 hour above 90°F) goes in the bin'], ['Fridge', 'At or below 40°F (4°C)'], ['Freezer', '0°F (−18°C)'], ['Danger zone', '40 to 140°F, bacteria grow fast'], ['Raw meat', 'Bottom shelf, own cutting board'], ['Leftovers', 'Eat within 3 to 4 days'], ['Reheat', 'To 165°F, steaming hot']]]]);
  G('tablesetting', 'Setting the Table', 'utensils', Z.p, 'Forks left, knives and spoons right.', 'Where the plates, cutlery and glasses go.',
    'Work from the outside in.', [['Basic', [['Plate', 'In the middle'], ['Fork', 'Left of the plate'], ['Knife', 'Right, blade facing the plate'], ['Spoon', 'Right of the knife'], ['Glass', 'Above the knife'], ['Napkin', 'On the plate or left of the fork']]],
      ['Fancy dinner', [['Salad fork', 'Outside the dinner fork'], ['Bread plate', 'Top left'], ['Dessert spoon', 'Above the plate'], ['Wine glass', 'Right of the water glass']]]]);
  G('sheetsguide', 'Sheets Guide', 'bed', Z.b, 'Percale: crisp and cool.', 'Sheet fabrics, thread count and how often to wash.',
    'Thread count over 400 is mostly marketing.', [['Fabrics', [['Percale', 'Crisp, cool, good for hot sleepers'], ['Sateen', 'Silky, warmer'], ['Linen', 'Breathable, softens with washing'], ['Flannel', 'Warm, for winter'], ['Jersey', 'Soft like a T-shirt']]],
      ['Care', [['Wash', 'Weekly, warm or hot'], ['Pillows', 'Wash every 6 months'], ['Duvet', 'Wash 2 or 3 times a year']]]]);
  G('floorcare', 'Floor Care', 'house', Z.br, 'Hardwood: damp, never wet.', 'How to clean each kind of floor without damaging it.',
    'Sweep or vacuum first, always.', [['Floors', [['Hardwood', 'Barely damp mop, wood cleaner, no steam'], ['Laminate', 'Damp mop, no standing water'], ['Tile', 'Any mop; scrub grout'], ['Vinyl', 'Mild soap and water'], ['Stone', 'pH-neutral cleaner, no vinegar'], ['Carpet', 'Vacuum weekly, deep clean yearly']]]]);

  P('chickendinners', 'Chicken Dinners', 'utensils', Z.y, 'Lemon garlic chicken thighs.', 'Ways to cook chicken so it’s not the same every week.',
    'Chicken, again, but different.', 'Pick one', ['Lemon garlic thighs', 'Chicken fajitas', 'Honey mustard chicken', 'Chicken parmesan', 'Butter chicken', 'Teriyaki chicken', 'Chicken pot pie', 'Buffalo chicken wraps', 'Roast chicken and veg', 'Chicken stir-fry'], 'Add a dish');
  P('pastadinners', 'Pasta Dinners', 'utensils', Z.r, 'Penne alla vodka.', 'Pasta dinners for busy nights.',
    'Pasta night.', 'Pick one', ['Spaghetti bolognese', 'Penne alla vodka', 'Pesto pasta with peas', 'Carbonara', 'Baked ziti', 'Mac and cheese', 'Shrimp scampi', 'Pasta e fagioli', 'Lasagna', 'Cacio e pepe'], 'Add a dish');
  P('slowcookermeals', 'Slow Cooker Meals', 'timer', Z.am, 'Pulled pork for tacos.', 'Set-and-forget dinners for the slow cooker.',
    'Start it in the morning.', 'Pick one', ['Pulled pork', 'Beef stew', 'Chicken tortilla soup', 'Chili', 'Pot roast', 'Salsa chicken', 'Lentil curry', 'Meatballs in sauce', 'Ham and bean soup', 'Butter chicken'], 'Add a meal');

  K('meatperperson', 'Meat per Person', 'users', Z.r, '10 people: 5 lb boneless.', 'How much meat to buy for a meal, by guests.',
    'About ½ lb boneless or ¾ lb bone-in per adult.', f('a', 'Adults', 8) + f('k', 'Kids', 2) + f('t', 'Cut', '0.5', o([['0.5', 'Boneless'], ['0.75', 'Bone-in'], ['1.25', 'Whole turkey'], ['1', 'Ribs']])),
    M('lb', 'Buy'), `function go() { const lb = (v('a') + v('k') / 2) * +$('t').value; put('lb', num(lb) + ' lb (' + num(lb * 0.4536) + ' kg)'); }`);
  K('twodishes', 'Two Dishes, One Oven', 'flame', Z.o, '350° and 400°? Use 375°.', 'Cook two dishes that want different temperatures at the same time.',
    'Rough guide: meet in the middle and adjust times.', f('a', 'Dish A temp (°F)', 350) + f('ta', 'Dish A time (min)', 40) + f('b', 'Dish B temp (°F)', 400) + f('tb', 'Dish B time (min)', 25),
    R('na', 'Dish A new time') + R('nb', 'Dish B new time') + M('t', 'Set the oven to'),
    `function go() { const t = Math.round((v('a') + v('b')) / 2 / 5) * 5; put('t', t + '°F'); const adj = (T, m) => Math.round(m * (1 + (T - t) / 100 * 0.6)) + ' min'; put('na', adj(v('a'), v('ta'))); put('nb', adj(v('b'), v('tb'))); }`);
  K('costperload', 'Cost per Load', 'shirt', Z.b, '$0.62 a load.', 'What one load of laundry costs, with detergent, water and power.',
    '', f('d', 'Detergent bottle ($)', 14) + f('l', 'Loads per bottle', 64) + f('w', 'Washer energy and water ($)', 0.25) + f('dr', 'Dryer per load ($)', 0.4) + f('n', 'Loads a week', 4, undefined, true),
    R('wk', 'A week') + R('yr', 'A year') + M('c', 'Per load'), `function go() { const c = (v('l') ? v('d') / v('l') : 0) + v('w') + v('dr'); put('c', $$(c)); put('wk', $$(c * v('n'))); put('yr', $$(c * v('n') * 52)); }`);
  K('thermostatsave', 'Thermostat Savings', 'thermometer', Z.te, '7° lower at night: save ~$120.', 'Roughly what turning the heat down saves. About 1% per degree for 8 hours.',
    'A rough estimate.', f('b', 'Yearly heating bill ($)', 1200) + f('d', 'Degrees lower', 7) + f('h', 'Hours a day', 8),
    M('s', 'Saved a year'), `function go() { put('s', $$(v('b') * v('d') * 0.01 * v('h') / 8)); }`);
  K('ledsave', 'LED Bulb Savings', 'lightbulb', Z.y, '20 bulbs: $150 a year.', 'What you save by switching old bulbs to LEDs.',
    '', f('n', 'Bulbs', 20) + f('h', 'Hours a day each', 4) + f('o', 'Old bulb (W)', 60) + f('l', 'LED (W)', 9) + f('r', 'Power price ($/kWh)', 0.17, undefined, true),
    R('k', 'kWh saved a year') + M('s', 'Saved a year'), `function go() { const k = v('n') * v('h') * 365 * (v('o') - v('l')) / 1000; put('k', num(k, 0)); put('s', $$(k * v('r'))); }`);
  K('showerwater', 'Shower Water Use', 'droplets', Z.b, '10 min: 20 gallons.', 'How much water and heat your showers use.',
    'Standard heads use about 2 gallons a minute; low-flow 1.5.', f('m', 'Minutes', 10) + f('g', 'Head (gal/min)', 2) + f('p', 'Showers a week', 7) + f('c', 'Cost per gallon, heated ($)', 0.03),
    R('y', 'Gallons a year') + R('cy', 'Cost a year') + M('s', 'Gallons a shower'), `function go() { const s = v('m') * v('g'); put('s', num(s)); put('y', num(s * v('p') * 52, 0)); put('cy', $$(s * v('p') * 52 * v('c'))); }`);
  K('fansize', 'Ceiling Fan Size', 'repeat', Z.t, '12 x 14 room: 52-inch fan.', 'What size ceiling fan suits a room.',
    '', f('a', 'Room length (ft)', 12) + f('b', 'Room width (ft)', 14),
    R('ar', 'Area') + M('s', 'Fan size'), `function go() { const ar = v('a') * v('b'); put('ar', num(ar) + ' sq ft'); put('s', ar <= 75 ? '29 to 36 in' : ar <= 144 ? '36 to 44 in' : ar <= 225 ? '44 to 52 in' : ar <= 400 ? '52 to 56 in' : '60 in or two fans'); }`);
  K('treesize', 'Christmas Tree Size', 'gift', Z.g, '8 ft ceiling: a 7 ft tree.', 'What height tree fits your ceiling, and how many lights it needs.',
    'Leave room for the stand and topper.', f('c', 'Ceiling height (ft)', 8) + f('s', 'Stand height (in)', 6) + f('t', 'Topper (in)', 10),
    R('l', 'Lights (100 per foot)') + M('h', 'Biggest tree'), `function go() { const h = Math.max(0, v('c') - (v('s') + v('t') + 2) / 12); put('h', num(Math.floor(h * 2) / 2) + ' ft'); put('l', num(Math.round(h) * 100, 0) + ' bulbs'); }`);
  K('wrapping', 'Wrapping Paper', 'gift', Z.p, '12 x 8 x 4 box: 26 x 18 in.', 'How big a piece of paper to cut for a box.',
    'Cut it once, cut it right.', f('l', 'Length (in)', 12) + f('w', 'Width (in)', 8) + f('h', 'Height (in)', 4),
    M('s', 'Cut paper to'), `function go() { const a = 2 * (v('w') + v('h')) + 2, b = v('l') + v('h') + 1; put('s', num(a) + ' × ' + num(b) + ' in'); }`);

  return list;
}
