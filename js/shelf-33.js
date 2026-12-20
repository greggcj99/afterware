// Shelf, part thirty-three: around the house (cooking and food).
import { kit, Z } from './kit2.js';
import { D, f, R, M } from './kit.js';

export function shelf33(doc) {
  const { list, L, G, C, P, K } = kit(doc, 'home');

  P('saladideas', 'Salad Ideas', 'salad', Z.g, 'Greek salad with chickpeas?', 'Salads that make a whole meal. Tap for one, and add your own.',
    'Tonight’s salad.', 'Pick a salad', ['Greek salad with chickpeas', 'Chicken Caesar', 'Taco salad', 'Cobb salad', 'Pasta salad with pesto', 'Quinoa, feta and roast veg', 'Tuna and white bean', 'Asian slaw with peanuts', 'Caprese with bread', 'Steak and blue cheese'], 'Add a salad');
  P('sandwichideas', 'Sandwich Ideas', 'utensils', Z.o, 'Turkey, apple and cheddar.', 'Sandwiches for lunch when you’re stuck. Tap for one.',
    'Lunch, sorted.', 'Pick a sandwich', ['Turkey, apple and cheddar', 'BLT', 'Grilled cheese and tomato', 'Chicken pesto', 'Egg salad', 'Tuna melt', 'Hummus and veggie wrap', 'Ham and Swiss', 'Caprese panini', 'Peanut butter and banana'], 'Add a sandwich');
  P('easydesserts', 'Easy Desserts', 'cake', Z.p, 'Mug brownie, 90 seconds.', 'Desserts with few ingredients and little fuss.',
    'Something sweet.', 'Pick a dessert', ['Mug brownie', 'Banana bread', 'Fruit crumble', 'Chocolate-dipped strawberries', 'Rice pudding', 'No-bake cheesecake cups', 'Baked apples', 'Ice cream sundaes', 'Cookie bars', 'Yogurt parfaits'], 'Add a dessert');
  P('kiddinners', 'Kid-Friendly Dinners', 'baby', Z.y, 'Homemade chicken nuggets.', 'Dinners most kids will actually eat.',
    'Fewer dinner fights.', 'Pick a dinner', ['Chicken nuggets and peas', 'Mac and cheese with broccoli', 'Tacos, build your own', 'Spaghetti and meatballs', 'Homemade pizza', 'Breakfast for dinner', 'Quesadillas', 'Fried rice', 'Sliders', 'Baked potatoes with toppings'], 'Add a dinner');
  P('meatless', 'Meatless Meals', 'leaf', Z.g, 'Black bean burgers tonight.', 'Vegetarian dinners for a night off from meat.',
    'No meat tonight.', 'Pick a meal', ['Black bean burgers', 'Vegetable curry', 'Mushroom risotto', 'Lentil soup', 'Veggie stir-fry with tofu', 'Eggplant parmesan', 'Bean chili', 'Pasta primavera', 'Shakshuka', 'Falafel wraps'], 'Add a meal');
  P('soupideas', 'Soup Ideas', 'utensils', Z.am, 'Chicken noodle soup.', 'Soups for cold nights. Tap for one, and add your own.',
    'A pot of soup.', 'Pick a soup', ['Chicken noodle', 'Tomato with grilled cheese', 'Minestrone', 'Potato leek', 'Split pea', 'Beef and barley', 'Butternut squash', 'Chicken tortilla', 'French onion', 'White bean and kale'], 'Add a soup');

  G('leftovermakeovers', 'Leftover Makeovers', 'repeat', Z.te, 'Roast chicken? Make tacos.', 'What to turn last night’s dinner into.',
    'Second-night ideas.', [['Meat', [['Roast chicken', 'Tacos, soup, chicken salad, fried rice'], ['Steak', 'Steak sandwiches, salad, hash'], ['Pulled pork', 'Quesadillas, nachos, baked potatoes'], ['Ham', 'Omelettes, split pea soup, pasta']]],
      ['Sides', [['Rice', 'Fried rice, rice pudding, stuffed peppers'], ['Mashed potatoes', 'Potato cakes, shepherd’s pie topping'], ['Roast veg', 'Frittata, blended soup, pasta'], ['Pasta', 'Baked pasta, pasta frittata']]],
      ['Bread and more', [['Stale bread', 'French toast, croutons, bread pudding'], ['Chili', 'Chili dogs, baked potatoes, nachos'], ['Ripe bananas', 'Banana bread, smoothies, pancakes']]]]);
  G('knifecuts', 'Knife Cuts', 'scissors', Z.k, 'Dice: even cubes, about 1 cm.', 'What recipes mean by dice, mince, julienne and the rest.',
    'Cut sizes in recipes.', [['Cuts', [['Mince', 'As small as you can, under 3 mm'], ['Fine dice', 'About 3 mm cubes'], ['Small dice', 'About 6 mm cubes'], ['Medium dice', 'About 1 cm cubes'], ['Large dice', 'About 2 cm cubes'], ['Julienne', 'Matchsticks, 3 mm by 5 cm'], ['Chiffonade', 'Roll leaves, slice into thin ribbons'], ['Rough chop', 'Uneven pieces, about 2 cm']]],
      ['Tips', [['Claw grip', 'Tuck fingertips under, knuckles guide the blade'], ['Flat side down', 'Cut a flat side first so food can’t roll'], ['Sharp is safer', 'A dull knife slips more']]]]);
  G('cookingterms', 'Cooking Terms', 'book-open', Z.br, 'Braise: brown, then simmer covered.', 'Plain meanings of words recipes use.',
    'What the recipe means.', [['Heat', [['Simmer', 'Small bubbles, just below boiling'], ['Boil', 'Big rolling bubbles'], ['Sauté', 'Cook fast in a little fat, stirring'], ['Sear', 'Brown the outside over high heat'], ['Braise', 'Brown, then cook slowly covered in liquid'], ['Poach', 'Cook gently in barely moving water'], ['Broil', 'Cook under the top heat of the oven']]],
      ['Mixing', [['Fold', 'Gently lift and turn so air stays in'], ['Cream', 'Beat butter and sugar until fluffy'], ['Whisk', 'Beat fast to add air'], ['Knead', 'Push and fold dough to build stretch']]],
      ['Other', [['Deglaze', 'Add liquid to a hot pan and scrape up the brown bits'], ['Reduce', 'Simmer until thicker and stronger'], ['Rest', 'Let meat sit before cutting so juices stay in'], ['Zest', 'The coloured outer peel of citrus'], ['Blanch', 'Boil briefly, then plunge into cold water']]]]);
  G('spicepairings', 'Spice Pairings', 'sprout', Z.o, 'Chicken: paprika, garlic, thyme.', 'Which herbs and spices go with what.',
    'What goes with what.', [['Meat and fish', [['Chicken', 'Paprika, garlic, thyme, rosemary, cumin'], ['Beef', 'Black pepper, garlic, rosemary, chili'], ['Pork', 'Sage, fennel, mustard, apple spice'], ['Fish', 'Dill, lemon, parsley, paprika'], ['Lamb', 'Rosemary, mint, cumin, garlic']]],
      ['Vegetables', [['Potatoes', 'Rosemary, garlic, paprika, chives'], ['Carrots', 'Cumin, ginger, honey, thyme'], ['Tomatoes', 'Basil, oregano, garlic'], ['Squash', 'Cinnamon, nutmeg, sage'], ['Green beans', 'Garlic, lemon, almonds']]],
      ['Sweet', [['Apples', 'Cinnamon, nutmeg, cloves'], ['Chocolate', 'Vanilla, cinnamon, chili, sea salt'], ['Berries', 'Vanilla, lemon zest, mint']]]]);
  G('mealsfreeze', 'Meals That Freeze Well', 'thermometer', Z.t, 'Chili freezes for 3 months.', 'Dinners you can cook ahead and freeze, and how long they keep.',
    'Cook once, eat twice.', [['Freeze well', [['Chili and stews', 'Up to 3 months'], ['Soups (no cream)', 'Up to 3 months'], ['Lasagna', 'Up to 3 months, freeze before baking'], ['Meatballs', 'Up to 3 months'], ['Burritos', 'Up to 2 months, wrapped one by one'], ['Pancakes and waffles', 'Up to 2 months'], ['Cookie dough', 'Up to 3 months, scooped']]],
      ['Don’t freeze well', [['Fried food', 'Goes soggy'], ['Cream sauces', 'Can split'], ['Raw salad greens', 'Go limp'], ['Cooked pasta alone', 'Turns mushy']]]],
    'Cool food before freezing, label it with the date, and thaw in the fridge.');
  G('bakingratios', 'Baking Ratios', 'scale', Z.y, 'Pie crust: 3 flour, 2 fat, 1 water.', 'The ratios behind basic doughs and batters, by weight.',
    'Parts by weight.', [['Doughs', [['Bread', '5 flour : 3 water, plus salt and yeast'], ['Pie crust', '3 flour : 2 fat : 1 water'], ['Pasta', '3 flour : 2 egg'], ['Biscuits', '3 flour : 1 fat : 2 liquid']]],
      ['Batters', [['Pancakes', '2 flour : 2 milk : 1 egg : ½ butter'], ['Pound cake', '1 flour : 1 butter : 1 egg : 1 sugar'], ['Crêpes', '1 flour : 2 milk : 1 egg']]],
      ['Sauces', [['Vinaigrette', '3 oil : 1 vinegar'], ['Roux', '1 flour : 1 butter'], ['Simple syrup', '1 sugar : 1 water']]]]);
  G('quickpickles', 'Quick Pickles', 'droplet', Z.g, '1 cup vinegar, 1 cup water, 1 tbsp salt.', 'Fridge pickles in under an hour, no canning needed.',
    'Fridge pickles.', [['Brine', [['Vinegar', '1 cup (white, cider or rice)'], ['Water', '1 cup'], ['Salt', '1 tablespoon'], ['Sugar', '1 to 2 tablespoons (optional)']]],
      ['Good to pickle', [['Cucumbers', 'Ready in a day'], ['Red onions', 'Ready in 30 minutes'], ['Carrots', 'Ready in a day'], ['Jalapeños', 'Ready in a few hours'], ['Radishes', 'Ready in an hour']]],
      ['Steps', [['1', 'Slice veg and pack into a clean jar'], ['2', 'Add garlic, dill or peppercorns'], ['3', 'Heat brine until salt dissolves, pour over'], ['4', 'Cool, lid, refrigerate. Keeps about a month.']]]]);
  G('butter', 'Butter Measures', 'calculator', Z.y, '1 stick = ½ cup = 113 g.', 'Sticks, cups, tablespoons and grams of butter.',
    'US butter sticks.', [['Butter', [['1 tablespoon', '14 g'], ['¼ stick', '2 tbsp, 28 g'], ['½ stick', '¼ cup, 57 g'], ['1 stick', '½ cup, 8 tbsp, 113 g'], ['2 sticks', '1 cup, 227 g'], ['4 sticks', '2 cups, 1 lb, 454 g']]],
      ['Swaps', [['1 cup butter', '⅞ cup oil (for cakes and muffins)'], ['Salted for unsalted', 'Cut ¼ tsp salt per stick']]]]);
  G('thawing', 'Thawing Times', 'thermometer', Z.t, 'Whole chicken: 1 to 2 days in the fridge.', 'How long frozen food takes to thaw safely.',
    'In the fridge unless noted.', [['Fridge', [['Ground meat, 1 lb', '1 day'], ['Chicken breasts', '1 day'], ['Whole chicken', '1 to 2 days'], ['Roast, 3 to 4 lb', '1 to 2 days'], ['Turkey', '1 day per 4 to 5 lb'], ['Fish fillets', 'Overnight']]],
      ['Cold water (change every 30 min)', [['Fish fillets', '30 to 60 minutes'], ['1 lb meat', 'About 1 hour'], ['Whole chicken', '2 to 3 hours'], ['Turkey', '30 minutes per lb']]]],
    'Never thaw meat on the counter. Food thawed in cold water or the microwave should be cooked right away.');
  G('eggways', 'Ways to Cook Eggs', 'sun', Z.y, 'Jammy eggs: 6½ minutes.', 'Times and tips for boiled, poached, fried and scrambled eggs.',
    'From boiling water, large eggs.', [['Boiled', [['Runny', '6 minutes'], ['Jammy', '6½ to 7 minutes'], ['Medium', '8 minutes'], ['Hard', '10 to 11 minutes'], ['Tip', 'Into ice water right after, for easy peeling']]],
      ['Other ways', [['Poached', '3 minutes in barely simmering water with a splash of vinegar'], ['Fried, over easy', '2 minutes, flip, 30 seconds'], ['Scrambled', 'Low heat, keep stirring, take off while still glossy'], ['Baked', '12 to 15 min at 375°F in a greased muffin tin']]]]);
  G('pressurecooker', 'Pressure Cooker Times', 'gauge', Z.r, 'Chicken breasts: 10 minutes.', 'Cooking times for an electric pressure cooker, at high pressure.',
    'High pressure, then release.', [['Meat', [['Chicken breasts', '10 min, natural release 5'], ['Chicken thighs', '12 min'], ['Pork shoulder, chunks', '45 min, natural release'], ['Beef stew meat', '35 min'], ['Ribs', '25 min']]],
      ['Beans and grains', [['White rice', '4 min, natural release 10'], ['Brown rice', '22 min'], ['Black beans, dry', '30 min'], ['Chickpeas, dry', '40 min'], ['Lentils', '10 min'], ['Steel-cut oats', '10 min']]],
      ['Other', [['Potatoes, whole', '12 min'], ['Eggs', '5 min, then ice bath'], ['Frozen chicken breasts', '15 min']]]]);
  G('ripening', 'Ripening Guide', 'apple', Z.o, 'Avocado on the counter, then the fridge.', 'Which fruit ripens on the counter, and how to speed it up.',
    'Counter first, fridge once ripe.', [['Ripen on the counter', [['Avocados', '2 to 5 days; fridge once soft'], ['Bananas', 'Keep away from other fruit'], ['Peaches and plums', '1 to 3 days'], ['Pears', 'Ripe when soft near the stem'], ['Tomatoes', 'Never in the fridge'], ['Mangoes', 'Ripe when they give a little']]],
      ['Won’t ripen after picking', [['Berries', 'Fridge, wash just before eating'], ['Grapes', 'Fridge'], ['Citrus', 'Counter for a week, fridge longer'], ['Pineapple', 'Gets softer, not sweeter']]],
      ['Speed it up', [['Paper bag', 'Close it in a bag with a banana or apple']]]]);
  G('producestorage', 'Where to Store Produce', 'carrot', Z.g, 'Onions: cool, dark, not with potatoes.', 'Fridge, counter or cupboard, for fruit and vegetables.',
    'Where each one lasts longest.', [['Fridge', [['Leafy greens', 'In a bag with a paper towel'], ['Carrots', 'Tops off, in a bag'], ['Berries', 'Unwashed, in a vented box'], ['Broccoli', 'Loosely wrapped'], ['Herbs', 'Stems in water, like flowers (not basil)']]],
      ['Counter', [['Tomatoes', 'Stem side down'], ['Basil', 'In a glass of water'], ['Bananas', 'Apart from other fruit']]],
      ['Cool, dark cupboard', [['Potatoes', 'Not with onions'], ['Onions', 'Somewhere airy'], ['Garlic', 'Whole heads keep months'], ['Winter squash', 'Up to 2 months']]]]);

  C('cheeseboard', 'Cheese Board', 'layout-grid', Z.y, '3 cheeses, crackers, fruit, nuts.', 'What to put on a cheese board for guests.',
    'Plan for about 3 oz of cheese a person.', [['Cheese', ['A soft cheese (brie)', 'A hard cheese (aged cheddar)', 'A blue or goat cheese']], ['With it', ['Crackers and sliced baguette', 'Cured meat', 'Grapes or apple slices', 'Dried fruit', 'Nuts', 'Honey or jam', 'Olives or pickles']], ['Set up', ['Take cheese out 30 minutes early', 'A knife for each cheese', 'Small labels']]]);
  C('homebar', 'Home Bar', 'droplet', Z.i, '6 bottles make most drinks.', 'The basics for a home bar, ticked off as you stock it.',
    'The core bottles and tools.', [['Spirits', ['Vodka', 'Gin', 'White rum', 'Bourbon or whiskey', 'Tequila']], ['Mixers', ['Club soda', 'Tonic', 'Ginger beer', 'Cola', 'Fresh limes and lemons', 'Simple syrup', 'Bitters']], ['Tools', ['Shaker', 'Jigger', 'Strainer', 'Bar spoon', 'Ice trays']]]);

  L('usualorders', 'Usual Orders', 'utensils', Z.r, 'Thai place: pad see ew, extra spicy.', 'What everyone gets from the places you order from, so ordering is quick.',
    [['p', 'Place'], ['w', 'Who'], ['o', 'Usual order', 'text']], { group: 'p', sort: { k: 'p' }, count: '# orders saved', seed: [{ p: 'Thai Garden', w: 'Me', o: 'Pad see ew, spicy' }, { p: 'Thai Garden', w: 'Sam', o: 'Green curry' }, { p: 'Pizza place', w: 'Kids', o: 'Large cheese' }] });
  L('coffeeorders', 'Coffee Orders', 'coffee', Z.br, 'Jo: oat latte, no sugar.', 'How everyone takes their coffee or tea, for coffee runs and guests.',
    [['n', 'Person'], ['o', 'How they take it']], { sort: { k: 'n' }, count: '# people', seed: [{ n: 'Jo', o: 'Oat latte, no sugar' }, { n: 'Dad', o: 'Black, large' }] });
  L('smokinglog', 'Smoking Log', 'flame', Z.am, 'Brisket, 12 lb, 14 hours.', 'Each smoke or slow cook: the meat, weight, wood, time and how it turned out.',
    [['m', 'Meat'], ['d', 'Date', 'date'], ['w', 'Weight', 'number', ' lb'], ['h', 'Hours', 'number', ' h'], ['r', 'How it was', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# cooks', seed: [{ m: 'Brisket', d: D(-20), w: 12, h: 14, r: 4 }, { m: 'Pork butt', d: D(-45), w: 8, h: 10, r: 5 }] });
  L('breadlog', 'Bread Baking Log', 'cake', Z.y, 'Sourdough, 75% water: great crumb.', 'Each loaf you bake, what you changed and how it came out.',
    [['b', 'Bread'], ['d', 'Date', 'date'], ['n', 'What I changed'], ['r', 'Result', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# loaves', seed: [{ b: 'Sourdough', d: D(-3), n: '75% water', r: 4 }] });
  L('homebrew', 'Home Brew Log', 'droplet', Z.am, 'IPA bottled on Saturday.', 'Brews and batches, with brew day, bottling day and notes.',
    [['n', 'Batch'], ['d', 'Brewed', 'date'], ['b', 'Bottle on', 'date'], ['note', 'Notes']], { sort: { k: 'd', desc: true }, dueIn: 'b', toggle: { k: 'done', on: 'Bottled', note: 'Bottled' }, seed: [{ n: 'Pale ale', d: D(-10), b: D(4), note: 'OG 1.052' }] });
  L('ferments', 'Ferments', 'sprout', Z.te, 'Kimchi ready on Friday.', 'Kombucha, kimchi, sauerkraut and more: when you started and when to check.',
    [['n', 'What'], ['d', 'Started', 'date'], ['c', 'Check on', 'date']], { sort: { k: 'c' }, dueIn: 'c', toggle: { k: 'done', on: 'Done', note: 'Finished' }, seed: [{ n: 'Kimchi', d: D(-3), c: D(2) }, { n: 'Kombucha', d: D(-6), c: D(1) }] });
  L('winecellar', 'Wine Rack', 'droplet', Z.r, '14 bottles, 3 ready to drink.', 'Bottles you have at home, where they are and when to open them.',
    [['n', 'Wine'], ['y', 'Year', 'number'], ['q', 'Bottles', 'number'], ['w', 'Drink by', 'number']], { sort: { k: 'w' }, right: 'q', total: { k: 'q', label: '# wines, $ bottles' }, seed: [{ n: 'Rioja Reserva', y: 2018, q: 2, w: 2028 }, { n: 'Sauvignon Blanc', y: 2023, q: 4, w: 2026 }] });
  L('partymenu', 'Party Menu', 'party-popper', Z.p, 'Dips done, mains Saturday.', 'Every dish for a party, who’s making it and whether it’s ready.',
    [['n', 'Dish'], ['w', 'Who’s making it'], ['c', 'Course']], { group: 'c', toggle: { k: 'done', on: 'Ready', note: 'Ready' }, count: '# dishes, % ready', seed: [{ n: 'Spinach dip', w: 'Me', c: 'Starters' }, { n: 'Lasagna', w: 'Me', c: 'Mains' }, { n: 'Salad', w: 'Ana', c: 'Mains' }, { n: 'Brownies', w: 'Sam', c: 'Dessert' }] });
  L('holidaybaking', 'Holiday Baking', 'gift', Z.r, '6 kinds of cookies, 2 to go.', 'What to bake for the holidays and who it’s for.',
    [['n', 'What to bake'], ['w', 'For'], ['b', 'Bake on', 'date']], { sort: { k: 'b' }, dueIn: 'b', toggle: { k: 'done', on: 'Baked', note: 'Baked' }, count: '# bakes, % done', seed: [{ n: 'Gingerbread', w: 'Neighbours', b: D(3) }, { n: 'Shortbread', w: 'Teachers', b: D(5) }] });
  L('foodwaste', 'Food Waste Log', 'leaf', Z.g, '$18 thrown out this month.', 'What you threw away and why, so you buy less next time.',
    [['n', 'Food'], ['d', 'Date', 'date'], ['a', 'Cost', 'money'], ['w', 'Why']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# things, $ wasted' }, seed: [{ n: 'Spinach', d: D(-2), a: 4, w: 'Went slimy' }, { n: 'Half a loaf', d: D(-6), a: 3, w: 'Mouldy' }] });
  L('usebydates', 'Use-By Dates', 'calendar', Z.o, 'Yogurt by Thursday.', 'Things in the fridge and cupboard, sorted by when they need using.',
    [['n', 'Food'], ['d', 'Use by', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Used', note: 'Used' }, seed: [{ n: 'Yogurt', d: D(3) }, { n: 'Chicken thighs', d: D(1) }, { n: 'Cream', d: D(6) }] });

  K('recipecost', 'Recipe Cost', 'coins', Z.g, '$2.40 a serving.', 'What a recipe costs to make, in total and per serving.',
    'Add up what the ingredients cost.', f('a', 'Ingredients ($)', 18) + f('s', 'Servings', 6) + f('x', 'Extra (spices, oil) ($)', 1.5, undefined, true),
    R('t', 'Total') + M('p', 'Per serving'), `function go() { const t = v('a') + v('x'); put('t', $$(t)); put('p', v('s') ? $$(t / v('s')) : '–'); }`);
  K('drinksparty', 'Drinks for a Party', 'party-popper', Z.i, '60 drinks, 20 lb of ice.', 'How many drinks and how much ice for a party, by guests and hours.',
    'About 2 drinks the first hour, 1 each hour after.', f('g', 'Guests', 20) + f('h', 'Hours', 3) + f('w', 'Share drinking wine (%)', 50, undefined, true),
    R('d', 'Drinks in all') + R('b', 'Bottles of wine') + R('c', 'Other drinks (cans)') + M('i', 'Ice'),
    `function go() { const d = Math.ceil(v('g') * (2 + Math.max(0, v('h') - 1))); const w = d * v('w') / 100; put('d', d); put('b', Math.ceil(w / 5)); put('c', Math.ceil(d - w)); put('i', Math.ceil(v('g') * 1) + ' lb'); }`);

  return list;
}
