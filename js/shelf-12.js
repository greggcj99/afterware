// Shelf, part twelve: around the house.
import { records, checklist, numlog, ref, picker, timing, big, seg } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf12(doc) {
  const { list, A } = shelfOf(doc);

  A('filters', 'home', 'Filter Changes', 'repeat', '#0e7490', 'Furnace filter due next week.',
    'The filters around the house and when each is next due: furnace, fridge water, range hood, vacuum. Overdue ones show in red.',
    'filter filters furnace hvac fridge water filter replace change due maintenance home',
    records({ key: 'filters', title: 'Filter Changes', sub: 'Next due first.', fields: [['n', 'Filter, e.g. Furnace 16x25x1'], ['d', 'Next due', 'date'], ['note', 'Size or part number']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Changed', note: 'Changed' }, count: '# filters', empty: 'Add a filter.',
      seed: [{ n: 'Furnace filter', d: D(6), note: '16x25x1' }, { n: 'Fridge water filter', d: D(40), note: 'LT1000P' }, { n: 'Range hood', d: D(-3), note: 'Wash in the dishwasher' }] }));

  A('bulbs', 'home', 'Light Bulbs', 'lightbulb', '#ca8a04', 'Which bulb the porch light takes.',
    'Which bulb each light takes, so you buy the right one the first time: base, brightness and colour.',
    'light bulbs bulb sizes base e26 led lamp fixture replace lighting',
    records({ key: 'bulbs', title: 'Light Bulbs', fields: [['n', 'Light, e.g. Porch'], ['b', 'Bulb, e.g. E26 LED 60W'], ['c', 'Colour, e.g. Warm white']], group: 'c', count: '# lights', empty: 'Add a light.',
      seed: [{ n: 'Porch', b: 'E26 LED, 60W equivalent', c: 'Warm white' }, { n: 'Bathroom vanity', b: 'G9 LED', c: 'Daylight' }, { n: 'Kitchen pendants', b: 'E12 candelabra', c: 'Warm white' }] }));

  A('paintcolors', 'home', 'Paint Colors', 'palette', '#c2417a', 'The exact white in the hallway.',
    'The paint colour, brand and finish for each room, for touch-ups and matching.',
    'paint colors colours room brand finish touch up match walls trim',
    records({ key: 'paintcolors', title: 'Paint Colors', fields: [['n', 'Room or surface'], ['c', 'Colour and brand'], ['f', 'Finish, e.g. Eggshell']], count: '# rooms', empty: 'Add a room.',
      seed: [{ n: 'Living room', c: 'Swiss Coffee, Behr', f: 'Eggshell' }, { n: 'Trim and doors', c: 'Pure White, Sherwin-Williams', f: 'Semi-gloss' }, { n: 'Bedroom', c: 'Pale Oak, Benjamin Moore', f: 'Matte' }] }));

  A('spices', 'home', 'Spice Rack', 'leaf', '#b45309', 'Out of cumin, again.',
    'The spices you keep. Uncheck the ones that run out, and the shopping list writes itself.',
    'spices spice rack herbs pantry running low kitchen cooking restock',
    checklist({ key: 'spices', title: 'Spice Rack', sub: 'Checked means you have it. Unchecked is your shopping list.', sections: [
      ['Everyday', ['Salt', 'Black pepper', 'Garlic powder', 'Onion powder', 'Paprika', 'Chili flakes']],
      ['Savoury', ['Cumin', 'Oregano', 'Thyme', 'Bay leaves', 'Curry powder', 'Smoked paprika']],
      ['Baking', ['Cinnamon', 'Nutmeg', 'Vanilla', 'Ginger']]] }));

  A('cleaningsupplies', 'home', 'Cleaning Supplies', 'droplets', '#2f6fe4', 'Running low on dish soap.',
    'Check off the cleaning supplies you have, and the rest is your shopping list.',
    'cleaning supplies restock dish soap sponges bleach detergent household shopping',
    checklist({ key: 'cleaningsupplies', title: 'Cleaning Supplies', sub: 'Tick what you have plenty of.', sections: [
      ['Kitchen', ['Dish soap', 'Dishwasher tabs', 'Sponges', 'Paper towels', 'Trash bags']],
      ['Laundry', ['Detergent', 'Stain remover', 'Dryer sheets']],
      ['Around the house', ['All-purpose spray', 'Glass cleaner', 'Toilet cleaner', 'Microfiber cloths', 'Vacuum bags']]] }));

  A('cleaningschedule', 'home', 'Weekly Cleaning', 'calendar-check', '#0f8a7e', 'A little each day, never a big clean.',
    'A cleaning job for each day of the week, so the house stays tidy without a weekend lost to it.',
    'cleaning schedule weekly routine daily tasks housework chores plan',
    records({ key: 'cleaningschedule', title: 'Weekly Cleaning', fields: [['n', 'Job'], ['d', 'Day']], group: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs, % done', empty: 'Add a job.',
      seed: [{ n: 'Bathrooms', d: 'Monday' }, { n: 'Dust and vacuum', d: 'Tuesday' }, { n: 'Change the sheets', d: 'Wednesday' }, { n: 'Kitchen deep clean', d: 'Thursday' }, { n: 'Floors', d: 'Friday' }] }));

  A('staples', 'home', 'Pantry Staples', 'shopping-bag', '#7c5a3a', 'Always have rice, eggs and onions.',
    'The basics worth always having. Uncheck what you’re out of, and you’ve got your list.',
    'pantry staples basics kitchen stock groceries always have list',
    checklist({ key: 'staples', title: 'Pantry Staples', sub: 'Checked means you have it.', sections: [
      ['Dry goods', ['Rice', 'Pasta', 'Flour', 'Sugar', 'Oats', 'Canned tomatoes', 'Beans']],
      ['Fridge', ['Eggs', 'Butter', 'Milk', 'Cheese']],
      ['Flavour', ['Olive oil', 'Salt', 'Pepper', 'Garlic', 'Onions', 'Stock cubes', 'Soy sauce']]] }));

  A('sparekeys', 'home', 'Spare Keys', 'key', '#ca8a04', 'Who has a key to the house.',
    'Who has a spare key to your house, car or shed, and where the hidden one is.',
    'spare keys who has a key house car neighbor copy keys lock',
    records({ key: 'sparekeys', title: 'Spare Keys', fields: [['n', 'Key, e.g. Front door'], ['w', 'Who has it, or where']], group: 'n', count: '# spare keys', empty: 'Add a spare key.',
      seed: [{ n: 'Front door', w: 'Neighbour (Linda)' }, { n: 'Front door', w: 'Mum' }, { n: 'Car', w: 'Kitchen drawer' }] }));

  A('batteries', 'home', 'Battery Sizes', 'zap', '#ea7a24', 'The remote takes two AAA.',
    'Which batteries each gadget takes, so you can stock up in one trip.',
    'battery sizes batteries aa aaa cr2032 9v remote smoke alarm devices',
    records({ key: 'batteries', title: 'Battery Sizes', fields: [['n', 'Device'], ['b', 'Battery, e.g. 2 × AAA']], group: 'b', count: '# devices', empty: 'Add a device.',
      seed: [{ n: 'TV remote', b: 'AAA' }, { n: 'Smoke alarms', b: '9V' }, { n: 'Kitchen scale', b: 'CR2032' }, { n: 'Wireless mouse', b: 'AA' }] }));

  A('maintlog', 'home', 'Home Repairs Log', 'hammer', '#7c5a3a', 'Roof fixed in 2024, $650.',
    'A record of repairs and improvements: what was done, when, by whom and for how much. Handy when you sell.',
    'home repairs log maintenance history improvements contractor cost record house',
    records({ key: 'maintlog', title: 'Home Repairs Log', fields: [['n', 'What was done'], ['d', 'When', 'date'], ['w', 'Who did it'], ['c', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'c', total: { k: 'c', label: '# jobs, $ in all' }, empty: 'Add a repair.',
      seed: [{ n: 'Water heater replaced', d: D(-200), w: 'Mike’s Plumbing', c: 1450 }, { n: 'Gutters cleaned', d: D(-60), w: 'Ourselves', c: 0 }, { n: 'Roof leak patched', d: D(-400), w: 'Top Roofing', c: 650 }] }));

  A('roommeasure', 'home', 'Room Measurements', 'ruler', '#2f6fe4', 'Will the sofa fit?',
    'The size of each room, window and doorway, for shopping for furniture, rugs and curtains.',
    'room measurements sizes dimensions furniture rug curtains window doorway fit',
    records({ key: 'roommeasure', title: 'Room Measurements', fields: [['n', 'What, e.g. Living room'], ['s', 'Size, e.g. 14 × 12 ft'], ['note', 'Note']], count: '# measurements', empty: 'Add a measurement.',
      seed: [{ n: 'Living room', s: '14 ft 2 in × 12 ft', note: '' }, { n: 'Front window', s: '64 × 48 in', note: 'Inside the frame' }, { n: 'Stair doorway', s: '30 in wide', note: 'Tight for a sofa' }] }));

  A('cookbookindex', 'home', 'Cookbook Index', 'book', '#c2417a', 'That lasagne is on page 112.',
    'Where your favourite recipes are in your cookbooks, so you don’t flip through three books to find them.',
    'cookbook index recipes page number favourite cookbooks kitchen find',
    records({ key: 'cookbookindex', title: 'Cookbook Index', fields: [['n', 'Recipe'], ['b', 'Book'], ['p', 'Page', 'number']], group: 'b', count: '# recipes', empty: 'Add a recipe.',
      seed: [{ n: 'Lasagne', b: 'Salt Fat Acid Heat', p: 112 }, { n: 'Banana bread', b: 'Joy of Cooking', p: 650 }, { n: 'Chicken curry', b: 'Joy of Cooking', p: 410 }] }));

  A('batchcook', 'home', 'Batch Cooking', 'utensils', '#3f7d3a', 'Sunday prep for the whole week.',
    'A plan for a batch-cooking session: what to cook, chop and portion so weeknights are easy.',
    'batch cooking meal prep sunday prep week freezer lunches plan',
    checklist({ key: 'batchcook', title: 'Batch Cooking', sub: 'Work top to bottom.', sections: [
      ['Start first', ['Rice or grains on', 'Tray of roast vegetables in', 'Protein in the oven']],
      ['While it cooks', ['Chop salad veg', 'Make a sauce or dressing', 'Wash fruit']],
      ['Pack up', ['Portion lunches', 'Label and freeze extras', 'Clean as you go']]] }));

  A('thanksgiving', 'home', 'Big Dinner Timeline', 'clock', '#b45309', 'When the turkey goes in.',
    'A countdown for cooking a big holiday dinner: what to do days before, the morning of and the last hour.',
    'thanksgiving christmas dinner timeline turkey cooking plan holiday meal schedule',
    checklist({ key: 'thanksgiving', title: 'Big Dinner Timeline', sub: 'For a holiday roast dinner.', sections: [
      ['Days before', ['Plan the menu and headcount', 'Shop', 'Thaw the turkey in the fridge (1 day per 4–5 lb)', 'Make pie and cranberry sauce']],
      ['Morning of', ['Take the bird out an hour before', 'Stuffing prepped', 'Set the table']],
      ['Cooking', ['Roast goes in', 'Potatoes on', 'Rest the roast 30 minutes', 'Make gravy while it rests', 'Vegetables in last']]] }));

  A('grillguide', 'home', 'Grill Guide', 'flame', '#d93f4c', 'Burgers: 4 minutes a side.',
    'Rough grilling times for common foods over medium-high heat. Always check meat with a thermometer.',
    'grill guide grilling times bbq barbecue burgers steak chicken vegetables heat',
    ref({ title: 'Grill Guide', sub: 'Medium-high heat, lid closed.', note: 'Times are rough. Use a thermometer: chicken 165°F, burgers 160°F, steak 130–145°F.', sections: [
      ['Meat', [['Burgers (¾ inch)', '4–5 min a side'], ['Steak (1 inch)', '4–6 min a side'], ['Chicken breast', '6–8 min a side'], ['Chicken thighs', '5–7 min a side'], ['Sausages', '12–15 min, turning'], ['Pork chops (1 inch)', '5–6 min a side']]],
      ['Fish', [['Salmon fillet', '4–5 min skin side, 2–3 more'], ['Shrimp', '2–3 min a side']]],
      ['Veg', [['Corn on the cob', '10–15 min, turning'], ['Peppers and onions', '8–10 min'], ['Zucchini slices', '3–4 min a side'], ['Asparagus', '5–7 min']]]] }));

  A('winepairing', 'home', 'Wine Pairing', 'heart', '#c2417a', 'What goes with salmon?',
    'A simple guide to which wine goes with which food. Drink what you like; these are just safe bets.',
    'wine pairing food red white what goes with dinner guide',
    ref({ title: 'Wine Pairing', sub: 'Safe bets for common dishes.', sections: [
      ['Meat', [['Steak', 'Cabernet Sauvignon, Malbec'], ['Roast chicken', 'Chardonnay, Pinot Noir'], ['Pork', 'Pinot Noir, Riesling'], ['Lamb', 'Syrah, Rioja']]],
      ['Fish', [['Salmon', 'Pinot Noir, rosé'], ['White fish', 'Sauvignon Blanc, Pinot Grigio'], ['Shellfish', 'Champagne, Albariño']]],
      ['Other', [['Pizza and pasta in red sauce', 'Chianti, Sangiovese'], ['Spicy food', 'Off-dry Riesling'], ['Cheese board', 'Port, Merlot, sparkling'], ['Chocolate', 'Port, Zinfandel']]]] }));

  A('inseason', 'home', 'What’s in Season', 'carrot', '#3f7d3a', 'Strawberries in June, squash in fall.',
    'Fruit and vegetables at their best each season in North America, for better flavour and prices.',
    'seasonal produce in season fruit vegetables farmers market spring summer fall winter',
    ref({ title: 'What’s in Season', sub: 'Roughly, for North America.', sections: [
      ['Spring', [['Vegetables', 'Asparagus, peas, spinach, radishes'], ['Fruit', 'Strawberries, rhubarb']]],
      ['Summer', [['Vegetables', 'Tomatoes, corn, zucchini, peppers, green beans'], ['Fruit', 'Berries, peaches, cherries, watermelon']]],
      ['Fall', [['Vegetables', 'Squash, pumpkin, sweet potatoes, Brussels sprouts'], ['Fruit', 'Apples, pears, grapes, cranberries']]],
      ['Winter', [['Vegetables', 'Kale, cabbage, carrots, leeks, potatoes'], ['Fruit', 'Citrus: oranges, grapefruit, clementines']]]] }));

  A('foodkeeps', 'home', 'How Long Food Keeps', 'thermometer', '#0e7490', 'Cooked rice: 4 to 6 days.',
    'How long common foods keep in the fridge and freezer, based on general food safety guidance. When in doubt, throw it out.',
    'food storage how long keeps fridge freezer leftovers safety shelf life',
    ref({ title: 'How Long Food Keeps', sub: 'Fridge at 40°F / 4°C or colder.', note: 'General guidance. If it smells or looks off, throw it out.', sections: [
      ['Fridge', [['Cooked leftovers', '3–4 days'], ['Cooked rice', '4–6 days'], ['Raw chicken', '1–2 days'], ['Raw ground meat', '1–2 days'], ['Raw steak', '3–5 days'], ['Eggs in shell', '3–5 weeks'], ['Opened milk', 'About 7 days'], ['Deli meat (opened)', '3–5 days']]],
      ['Freezer', [['Raw chicken', 'Up to 9 months'], ['Ground meat', '3–4 months'], ['Cooked leftovers', '2–3 months'], ['Bread', '3 months'], ['Soup and stew', '2–3 months']]]] }));

  A('recycling', 'home', 'Recycling Guide', 'repeat', '#3f7d3a', 'Does the pizza box go in?',
    'What usually can and can’t go in curbside recycling. Rules vary by town, so check yours.',
    'recycling guide recycle trash what goes where plastic cardboard glass compost',
    ref({ title: 'Recycling Guide', sub: 'Typical curbside rules. Check your town’s.', sections: [
      ['Usually yes', [['Cardboard', 'Flattened, dry'], ['Paper and mail', 'Yes'], ['Plastic bottles and jugs', 'Empty, caps on'], ['Cans', 'Rinsed'], ['Glass bottles and jars', 'In most towns']]],
      ['Usually no', [['Plastic bags and wrap', 'Take back to the store'], ['Greasy pizza box bottoms', 'Trash or compost'], ['Batteries', 'Drop-off only'], ['Coffee cups', 'Lined, usually trash'], ['Hoses and cords', 'They jam the machines']]]] }));

  A('plantcare', 'home', 'Houseplant Care', 'sprout', '#3f7d3a', 'How much light does a pothos need?',
    'Light and water needs for common houseplants.',
    'houseplant care guide plants light water pothos snake plant monstera fern succulent',
    ref({ title: 'Houseplant Care', sub: 'Light, then water.', note: 'Most houseplants die from too much water. Check the soil first.', sections: [
      ['Easy', [['Pothos', 'Low to bright indirect; water when top inch is dry'], ['Snake plant', 'Any light; water every 2–3 weeks'], ['ZZ plant', 'Low light; water monthly'], ['Spider plant', 'Bright indirect; keep lightly moist']]],
      ['Medium', [['Monstera', 'Bright indirect; water when top 2 inches are dry'], ['Peace lily', 'Low to medium; droops when thirsty'], ['Rubber plant', 'Bright indirect; water when top inch is dry']]],
      ['Fussy', [['Fiddle leaf fig', 'Bright, steady light; don’t move it'], ['Fern', 'Indirect light; keep soil moist, likes humidity'], ['Succulents', 'Full sun; water only when bone dry']]]] }));

  A('compost', 'home', 'Compost Guide', 'leaf', '#7c5a3a', 'Coffee grounds yes, meat no.',
    'What can and can’t go in a home compost pile. Aim for about two to three parts brown to one part green.',
    'compost composting guide greens browns kitchen scraps garden what goes in',
    ref({ title: 'Compost Guide', sub: 'About 2–3 parts brown to 1 part green.', sections: [
      ['Greens', [['Fruit and veg scraps', 'Yes'], ['Coffee grounds and filters', 'Yes'], ['Tea bags', 'Yes, if plastic-free'], ['Grass clippings', 'Thin layers']]],
      ['Browns', [['Dry leaves', 'Yes'], ['Cardboard and paper', 'Torn up'], ['Straw', 'Yes'], ['Sawdust', 'Untreated wood only']]],
      ['Keep out', [['Meat and fish', 'Attracts pests'], ['Dairy and oil', 'Attracts pests'], ['Pet waste', 'Not for food gardens'], ['Diseased plants', 'Can spread']]]] }));

  A('garage', 'home', 'Garage Clean-Out', 'wrench', '#23201b', 'Find the floor again.',
    'A step-by-step plan to clear and organise the garage in a weekend.',
    'garage clean out declutter organize storage shelves weekend project',
    checklist({ key: 'garage', title: 'Garage Clean-Out', sub: 'Do it in one go if you can.', sections: [
      ['Clear', ['Pull everything out', 'Sort: keep, donate, sell, trash', 'Take hazardous waste to drop-off']],
      ['Clean', ['Sweep and hose the floor', 'Check for leaks and pests']],
      ['Put back', ['Shelves or hooks up', 'Like with like', 'Label bins', 'Most-used near the door']]] }));

  A('declutter', 'home', 'Declutter by Room', 'package', '#c2417a', 'One drawer at a time.',
    'A room-by-room list of small decluttering jobs. Do one a day and the house gets lighter.',
    'declutter decluttering minimalism tidy organize rooms drawers closet donate',
    checklist({ key: 'declutter', title: 'Declutter by Room', sub: 'One small job a day.', sections: [
      ['Kitchen', ['Junk drawer', 'Mugs and cups', 'Food containers without lids', 'Expired spices']],
      ['Bedroom', ['Clothes you haven’t worn in a year', 'Socks without pairs', 'Nightstand']],
      ['Bathroom', ['Old makeup and lotions', 'Expired medicine (take back to a pharmacy)', 'Towels']],
      ['Everywhere', ['Old cables and chargers', 'Books you won’t reread', 'Paperwork to shred']]] }));

  A('donatebox', 'home', 'Donation Box', 'gift', '#3f7d3a', 'Ready to drop off.',
    'Things you’re giving away, and where they’re going. Tick them when they’re dropped off; keep a note for taxes.',
    'donation box donate giveaway charity thrift store drop off declutter',
    records({ key: 'donatebox', title: 'Donation Box', fields: [['n', 'Item'], ['w', 'Where it’s going'], ['v', 'Value', 'money']], toggle: { k: 'gone', on: 'Dropped off', note: 'Dropped off' }, right: 'v', total: { k: 'v', label: '# items, $ in value' }, empty: 'Add something to give away.',
      seed: [{ n: 'Winter coats (2)', w: 'Goodwill', v: 40 }, { n: 'Kids’ books', w: 'Library sale', v: 15 }, { n: 'Toaster', w: 'Goodwill', v: 10 }] }));

  A('winterprep', 'home', 'Winter Storm Prep', 'cloud-sun', '#2f6fe4', 'Before the snow hits.',
    'What to do and have on hand before a winter storm.',
    'winter storm prep snow ice blizzard power outage cold preparedness checklist',
    checklist({ key: 'winterprep', title: 'Winter Storm Prep', sub: 'The day before.', sections: [
      ['Supplies', ['Water, 1 gallon a person a day', 'Food that needs no cooking', 'Flashlights and batteries', 'Phone power bank charged', 'Medicines refilled']],
      ['House', ['Ice melt and shovel', 'Let taps drip on very cold nights', 'Know where the water shut-off is', 'Blankets out']],
      ['Car', ['Fill the tank', 'Scraper and blanket in the car']]] }));

  A('fireplan', 'home', 'Fire Escape Plan', 'flame', '#d93f4c', 'Two ways out of every room.',
    'Make and practise a home fire escape plan with your family.',
    'fire escape plan safety family drill smoke alarms meeting place home',
    checklist({ key: 'fireplan', title: 'Fire Escape Plan', sub: 'Practise twice a year.', sections: [
      ['Plan', ['Two ways out of every room', 'Pick a meeting spot outside', 'Windows open easily', 'Escape ladder for upstairs rooms']],
      ['Alarms', ['Smoke alarm in every bedroom', 'One on every level', 'Test monthly']],
      ['Practise', ['Do a drill with everyone', 'Teach kids to get low and go', 'Never go back inside']]] }));

  A('fishtank', 'home', 'Fish Tank Log', 'waves', '#0e7490', 'Water changed 6 days ago.',
    'Log water changes, tests and feeding for your aquarium, newest first.',
    'fish tank aquarium log water change test ph ammonia feeding fish care',
    records({ key: 'fishtank', title: 'Fish Tank Log', fields: [['n', 'What, e.g. 25% water change'], ['d', 'Date', 'date'], ['note', 'Readings or notes']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log a water change.',
      seed: [{ n: '25% water change', d: D(-6), note: '' }, { n: 'Water test', d: D(-6), note: 'pH 7.2, ammonia 0' }, { n: 'Filter rinsed', d: D(-20), note: 'In tank water' }] }));

  A('drycleaning', 'home', 'Dry Cleaning', 'shirt', '#4338ca', 'Two shirts ready Thursday.',
    'What’s at the dry cleaner or tailor, when it’s ready and what it costs. Tick it off when you pick it up.',
    'dry cleaning tailor alterations pick up ticket laundry shirts suit',
    records({ key: 'drycleaning', title: 'Dry Cleaning', fields: [['n', 'What'], ['w', 'Where'], ['d', 'Ready', 'date'], ['c', 'Cost', 'money']], dueIn: 'd', toggle: { k: 'got', on: 'Picked up', note: 'Picked up' }, right: 'c', total: { k: 'c', label: '# items, $ to pay', open: true }, empty: 'Add something you dropped off.',
      seed: [{ n: 'Two shirts', w: 'Main St Cleaners', d: D(2), c: 9 }, { n: 'Trousers hemmed', w: 'Tailor', d: D(5), c: 18 }] }));

  A('neighbors', 'home', 'Neighbors', 'house', '#0f8a7e', 'Linda next door, 555-0102.',
    'Your neighbours’ names, numbers and the little things worth remembering, like their dog’s name.',
    'neighbors neighbours contacts names phone numbers street community',
    records({ key: 'neighbors', title: 'Neighbors', fields: [['n', 'Name'], ['a', 'Where, e.g. Next door'], ['p', 'Phone', 'tel'], ['note', 'Note']], count: '# neighbours', empty: 'Add a neighbour.',
      seed: [{ n: 'Linda and Tom', a: 'Next door, left', p: '555-0102', note: 'Has our spare key' }, { n: 'The Garcias', a: 'Across the street', p: '', note: 'Dog called Biscuit' }] }));

  A('meters', 'home', 'Meter Readings', 'gauge', '#ea7a24', 'Check the bill against the meter.',
    'Log your electric, gas or water meter reading now and then to spot leaks and check bills.',
    'meter readings electric gas water usage bill check leak utility',
    numlog({ key: 'meters', title: 'Meter Readings', placeholder: 'Reading', unit: '', latest: 'Last reading', note: 'Which meter', days: 60, seed: [[60, 41230, 'Electric'], [30, 41890, 'Electric'], [1, 42515, 'Electric']] }));

  A('thermostat', 'home', 'Thermostat Settings', 'thermometer', '#d93f4c', '68° by day, 62° at night.',
    'The thermostat settings that work for your home, by season and time of day.',
    'thermostat settings temperature heating cooling schedule energy saving home',
    records({ key: 'thermostat', title: 'Thermostat Settings', fields: [['n', 'When, e.g. Winter, day'], ['t', 'Temperature'], ['note', 'Note']], right: 't', count: '# settings', empty: 'Add a setting.',
      seed: [{ n: 'Winter, daytime', t: '68°F' }, { n: 'Winter, night', t: '62°F' }, { n: 'Summer, home', t: '76°F' }, { n: 'Away', t: '58°F / 85°F' }] }));

  A('eggtimer', 'home', 'Egg Timer', 'timer', '#ca8a04', 'Soft, jammy or hard.',
    'Times for boiled eggs straight from the fridge into boiling water: soft, jammy, medium or hard. It beeps when they’re ready.',
    'egg timer boiled eggs soft jammy hard boiled minutes kitchen cooking',
    {
      css: `${big}${seg}.big b{font-size:72px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Egg Timer</h1><div class="mute">Eggs from the fridge into boiling water.</div><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k"></span><b id="t"></b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `const O = [['Soft', 6], ['Jammy', 7], ['Medium', 9], ['Hard', 12]];
let s = load('eggtimer', 1), left = O[s][1] * 60, timer = null;
function show() { $('t').textContent = left ? mmss(left) : 'Ready!'; $('k').textContent = O[s][0] + ', ' + O[s][1] + ' minutes' + (left ? '' : ': into cold water');
  $('seg').innerHTML = O.map((x, i) => '<button data-i="' + i + '" class="' + (i === s ? 'on' : '') + '">' + x[0] + '</button>').join(''); }
$('seg').onclick = (e) => { const i = e.target.dataset.i; if (i == null || timer) return; s = +i; left = O[s][1] * 60; keep('eggtimer', s); show(); };
$('go').onclick = () => { if (timer) { clearInterval(timer); timer = null; left = O[s][1] * 60; $('go').textContent = 'Start'; return show(); }
  left = O[s][1] * 60; $('go').textContent = 'Stop'; timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); timer = null; beep(); setTimeout(beep, 600); $('go').textContent = 'Start'; } show(); }, 1000); show(); };
show();`,
    });

  A('oventemps', 'home', 'Oven Temperatures', 'flame', '#b45309', '350°F is 180°C, gas mark 4.',
    'Oven temperatures in Fahrenheit, Celsius, fan oven and gas mark, for recipes from anywhere.',
    'oven temperatures conversion fahrenheit celsius gas mark fan oven baking',
    ref({ title: 'Oven Temperatures', sub: 'Fan ovens run about 20°C cooler.', sections: [
      ['Common settings', [['250°F', '120°C · fan 100°C · gas ½'], ['300°F', '150°C · fan 130°C · gas 2'], ['325°F', '160°C · fan 140°C · gas 3'], ['350°F', '180°C · fan 160°C · gas 4'], ['375°F', '190°C · fan 170°C · gas 5'], ['400°F', '200°C · fan 180°C · gas 6'], ['425°F', '220°C · fan 200°C · gas 7'], ['450°F', '230°C · fan 210°C · gas 8']]]] }));

  A('sourdough', 'home', 'Sourdough Starter', 'cake', '#7c5a3a', 'Fed this morning, doubled by noon.',
    'Log feedings for your sourdough starter, with the ratio and how it rose.',
    'sourdough starter feeding log bread baking flour water rise levain',
    records({ key: 'sourdough', title: 'Sourdough Starter', fields: [['n', 'Feeding, e.g. 1:1:1'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['r', 'How it rose']], sort: { k: 'd', desc: true }, count: '# feedings', empty: 'Log a feeding.',
      seed: [{ n: '1:1:1', d: D(0), t: '08:00', r: 'Doubled in 5 hours' }, { n: '1:2:2', d: D(-1), t: '20:00', r: 'Slow, kitchen was cold' }] }));

  A('seedstart', 'home', 'Seed Starting', 'sprout', '#3f7d3a', 'Tomatoes: 6 to 8 weeks before frost.',
    'When to start common vegetable seeds indoors, counted back from your last spring frost date.',
    'seed starting indoors garden vegetables last frost weeks tomatoes peppers planting',
    ref({ title: 'Seed Starting', sub: 'Weeks before your last spring frost.', note: 'Look up your average last frost date for your area.', sections: [
      ['Start indoors', [['Peppers', '8–10 weeks before'], ['Tomatoes', '6–8 weeks before'], ['Broccoli and cabbage', '6–8 weeks before'], ['Lettuce', '4–6 weeks before'], ['Squash and cucumbers', '2–4 weeks before']]],
      ['Sow straight outside', [['Peas', '4–6 weeks before'], ['Carrots and radishes', '2–4 weeks before'], ['Beans', 'After the last frost'], ['Corn', 'After the last frost']]]] }));

  A('weekendprojects', 'home', 'Weekend Projects', 'hammer', '#ea7a24', 'Something to fix this Saturday.',
    'Your list of small projects around the house. Tap for one to tackle this weekend.',
    'weekend projects diy home improvement ideas random picker fix house',
    picker({ key: 'weekendprojects', title: 'Weekend Projects', sub: 'Your list of jobs worth an afternoon.', button: 'What should I do?', placeholder: 'Add a project', items: ['Fix the squeaky door', 'Re-caulk the bathtub', 'Hang the picture frames', 'Clean out the gutters', 'Organise the hall closet', 'Touch up paint in the hallway', 'Replace the porch light'] }));

  return list;
}
