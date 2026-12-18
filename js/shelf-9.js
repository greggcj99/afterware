// Shelf, part nine: everyday apps for the house, health and money, mostly built on the engines.
import { H } from './more-apps.js';
import { records, checklist, numlog, ref, picker, money, timing, big, sel, seg, fieldCss, result } from './engines.js';

const D = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

export function shelf9(doc) {
  const list = [];
  const A = (key, cat, name, icon, color, blurb, about, tags, p) =>
    list.push({ key, cat, name, icon, color, blurb, about, tags, code: doc({ name, icon, color }, color, p.css, p.body, H + p.js) });

  /* ---------------- Around the house ---------------- */

  A('freezer', 'home', 'Freezer Inventory', 'package', '#0e7490', 'What’s in the freezer, and since when.',
    'List what goes in the freezer and the date it went in. Oldest first, so you use things up before they get freezer burn.',
    'freezer inventory frozen food meals batch cooking leftovers kitchen dates',
    records({ key: 'freezer', title: 'Freezer Inventory', fields: [['n', 'What, e.g. Chili, 2 portions'], ['d', 'Frozen on', 'date'], ['q', 'How many']], sort: { k: 'd' }, count: '# things in the freezer', empty: 'The freezer’s empty.',
      seed: [{ n: 'Chicken soup', d: D(-60), q: '2 tubs' }, { n: 'Ground beef', d: D(-21), q: '1 lb' }, { n: 'Blueberries', d: D(-9), q: '1 bag' }, { n: 'Lasagne', d: D(-4), q: '4 portions' }] }));

  A('pros', 'home', 'Home Services', 'wrench', '#7c5a3a', 'The plumber who came that time.',
    'The plumber, electrician, handyman and cleaner you’ve used, with their number and a note on how it went. Tap to call.',
    'plumber electrician handyman contractor cleaner services contacts numbers home repair trades',
    records({ key: 'pros', title: 'Home Services', fields: [['n', 'Who, e.g. Mike the plumber'], ['k', 'What they do'], ['p', 'Phone', 'tel'], ['note', 'Note']], group: 'k', count: '# people saved', empty: 'Add someone you’d hire again.',
      seed: [{ n: 'Mike’s Plumbing', k: 'Plumber', p: '555-0161', note: 'Fixed the water heater, fair price' }, { n: 'Bright Spark Electric', k: 'Electrician', p: '555-0133', note: '' }, { n: 'Ana', k: 'Cleaner', p: '555-0187', note: 'Every other Friday' }] }));

  A('models', 'home', 'Model Numbers', 'scan-barcode', '#4338ca', 'The dishwasher’s model number, for parts.',
    'Model and serial numbers for your appliances and gadgets, so ordering a part or booking a repair doesn’t mean pulling the fridge out.',
    'model number serial appliance parts repair fridge dishwasher washer furnace manual',
    records({ key: 'models', title: 'Model Numbers', fields: [['n', 'Appliance'], ['m', 'Model'], ['sn', 'Serial'], ['note', 'Note']], count: '# appliances', empty: 'Add your first appliance.',
      seed: [{ n: 'Dishwasher', m: 'SHX878WD5N', sn: 'FD 9802 00412', note: 'Bought 2023' }, { n: 'Fridge', m: 'LRFXS2503S', sn: '', note: 'Water filter LT1000P' }, { n: 'Furnace', m: '59SC5A060', sn: '', note: 'Filter 16x25x1' }] }));

  A('seasonal', 'home', 'Seasonal Home Checklist', 'leaf', '#3f7d3a', 'Spring and fall jobs around the house.',
    'The jobs that come round every season: clean the gutters, service the AC, check the smoke alarms. Work through each season’s list.',
    'seasonal home maintenance checklist spring fall autumn winter summer gutters smoke alarms house',
    checklist({ key: 'seasonal', title: 'Seasonal Home Checklist', sub: 'Uncheck everything when the season comes round.', sections: [
      ['Spring', ['Clean the gutters', 'Service the AC', 'Wash the windows', 'Check the roof for damage']],
      ['Summer', ['Clean the grill', 'Check the deck or patio', 'Trim trees away from the house']],
      ['Fall', ['Clean the gutters again', 'Service the furnace', 'Drain outdoor taps', 'Test smoke and CO alarms']],
      ['Winter', ['Check for drafts', 'Stock up on ice melt', 'Change the furnace filter']]] }));

  A('laundrysymbols', 'home', 'Laundry Symbols', 'shirt', '#2f6fe4', 'What does the tub with two dots mean?',
    'What the symbols on clothing labels mean, in plain words: washing temperatures, drying, ironing and bleach.',
    'laundry symbols care label washing instructions iron dry clean tumble dry bleach clothes',
    ref({ title: 'Laundry Symbols', sub: 'What clothing labels are telling you.', sections: [
      ['Washing (tub)', [['Tub', 'Machine wash'], ['Tub with 1 dot', 'Cold, about 30°C / 86°F'], ['Tub with 2 dots', 'Warm, about 40°C / 104°F'], ['Tub with 3 dots', 'Hot, about 50°C / 122°F'], ['Tub with a line under', 'Permanent press, gentler cycle'], ['Tub with 2 lines under', 'Delicate or wool cycle'], ['Tub with a hand', 'Hand wash only'], ['Tub crossed out', 'Do not wash']]],
      ['Drying (square)', [['Square with a circle', 'Tumble dry'], ['Circle with 1 dot', 'Tumble dry low'], ['Circle with 2 dots', 'Tumble dry medium'], ['Circle crossed out', 'Do not tumble dry'], ['Square with a curve at the top', 'Line dry'], ['Square with a horizontal line', 'Dry flat']]],
      ['Ironing and bleach', [['Iron with 1 dot', 'Low heat'], ['Iron with 2 dots', 'Medium heat'], ['Iron with 3 dots', 'High heat'], ['Iron crossed out', 'Do not iron'], ['Empty triangle', 'Any bleach'], ['Triangle with lines', 'Non-chlorine bleach only'], ['Triangle crossed out', 'Do not bleach'], ['Circle', 'Dry clean']]]] }));

  A('stains', 'home', 'Stain Removal', 'droplets', '#c2417a', 'Red wine on the carpet? Do this.',
    'Quick, plain instructions for common stains: wine, coffee, grease, blood, grass and more. Always test on a hidden spot first.',
    'stain stains removal remove wine coffee grease blood grass ink laundry carpet cleaning tips',
    ref({ title: 'Stain Removal', sub: 'Blot, don’t rub. Test on a hidden spot first.', note: 'Cold water for protein stains like blood and egg. Hot water sets them.', sections: [
      ['Drinks', [['Red wine', 'Blot, cover with salt or baking soda, then rinse with cold water and wash'], ['Coffee or tea', 'Rinse from the back with cold water, then dish soap and wash'], ['Juice', 'Cold water, then a little white vinegar and dish soap']]],
      ['Food', [['Grease or oil', 'Cover with baking soda or cornstarch for 15 minutes, brush off, then dish soap and the warmest water the fabric allows'], ['Tomato sauce', 'Scrape off, rinse cold from the back, dish soap, then wash'], ['Chocolate', 'Scrape, then cold water and laundry detergent']]],
      ['Other', [['Blood', 'Cold water only, then hydrogen peroxide on white fabrics'], ['Grass', 'Laundry detergent or a little rubbing alcohol, then wash'], ['Ink', 'Rubbing alcohol or hand sanitizer, blot, then wash'], ['Sweat', 'Paste of baking soda and water, leave 30 minutes, then wash']]]] }));

  A('meattemps', 'home', 'Meat Temperatures', 'thermometer', '#d93f4c', 'Chicken is done at 165°F.',
    'Safe internal cooking temperatures for meat, fish and eggs, from the USDA guidelines, plus resting times. Use a food thermometer in the thickest part.',
    'meat temperature cooking safe internal thermometer chicken beef pork steak fish usda doneness',
    ref({ title: 'Meat Temperatures', sub: 'Safe internal temperatures (USDA).', note: 'Let beef, pork, lamb and veal rest 3 minutes before cutting.', sections: [
      ['Poultry', [['Chicken, turkey, duck', '165°F / 74°C'], ['Ground poultry', '165°F / 74°C']]],
      ['Beef, pork, lamb', [['Steaks, chops, roasts', '145°F / 63°C, then rest 3 min'], ['Ground beef or pork', '160°F / 71°C'], ['Ham, fresh', '145°F / 63°C'], ['Ham, precooked, reheated', '140°F / 60°C']]],
      ['Steak doneness (not USDA)', [['Rare', '125°F / 52°C'], ['Medium rare', '135°F / 57°C'], ['Medium', '145°F / 63°C'], ['Well done', '160°F / 71°C']]],
      ['Other', [['Fish and shellfish', '145°F / 63°C'], ['Egg dishes', '160°F / 71°C'], ['Leftovers and casseroles', '165°F / 74°C']]]] }));

  A('cookingtimes', 'home', 'Cooking Times', 'clock', '#b45309', 'Rice 18 minutes, soft eggs 6.',
    'How long to cook the basics: eggs, rice, pasta, potatoes and vegetables. A quick reminder for the things you make all the time.',
    'cooking times how long boil eggs rice pasta potatoes vegetables roast kitchen guide',
    ref({ title: 'Cooking Times', sub: 'Times are a guide. Taste as you go.', sections: [
      ['Eggs (from boiling)', [['Soft boiled', '6 minutes'], ['Jammy', '7 minutes'], ['Hard boiled', '10–11 minutes'], ['Poached', '3 minutes']]],
      ['Grains and pasta', [['White rice', '18 minutes covered, then rest 5'], ['Brown rice', '40–45 minutes'], ['Quinoa', '15 minutes'], ['Dried pasta', '8–12 minutes, see the box'], ['Fresh pasta', '2–4 minutes']]],
      ['Vegetables', [['Potatoes, boiled', '15–20 minutes, cut in chunks'], ['Potatoes, roasted at 425°F', '35–45 minutes'], ['Broccoli, steamed', '5 minutes'], ['Green beans, boiled', '4–5 minutes'], ['Corn on the cob', '5–7 minutes']]]] }));

  A('substitutes', 'home', 'Baking Substitutes', 'cake', '#ca8a04', 'Out of buttermilk? Use milk and lemon.',
    'What to use when you’re missing an ingredient: buttermilk, eggs, baking powder, brown sugar and more.',
    'baking substitutes substitution swap ingredient buttermilk egg baking powder soda brown sugar butter cooking',
    ref({ title: 'Baking Substitutes', sub: 'When you’re one ingredient short.', sections: [
      ['Dairy', [['1 cup buttermilk', '1 cup milk + 1 tbsp lemon juice or vinegar, wait 5 minutes'], ['1 cup sour cream', '1 cup plain yogurt'], ['1 cup heavy cream', '¾ cup milk + ¼ cup melted butter (not for whipping)'], ['1 cup butter', '1 cup margarine, or ⅞ cup oil']]],
      ['Eggs', [['1 egg', '1 tbsp ground flax + 3 tbsp water, rest 5 minutes'], ['1 egg (in muffins, cakes)', '¼ cup applesauce or mashed banana']]],
      ['Leaveners and sugar', [['1 tsp baking powder', '¼ tsp baking soda + ½ tsp cream of tartar'], ['1 cup brown sugar', '1 cup white sugar + 1 tbsp molasses'], ['1 cup powdered sugar', '1 cup sugar + 1 tbsp cornstarch, blended fine'], ['1 cup self-rising flour', '1 cup flour + 1½ tsp baking powder + ¼ tsp salt']]]] }));

  A('packages', 'home', 'Packages', 'package', '#a16207', 'Three deliveries on the way.',
    'Track what you’ve ordered and when it should arrive. Tick it off when it turns up, so nothing goes missing on the porch unnoticed.',
    'packages deliveries delivery orders online shopping tracking arriving parcel amazon mail',
    records({ key: 'packages', title: 'Packages', fields: [['n', 'What’s coming'], ['from', 'From'], ['d', 'Expected', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'got', on: 'Arrived', note: 'Arrived' }, count: '# orders', empty: 'Nothing on the way.',
      seed: [{ n: 'Running shoes', from: 'Online', d: D(1), got: 0 }, { n: 'Printer ink', from: 'Office store', d: D(3), got: 0 }, { n: 'Birthday present for Mom', from: 'Etsy', d: D(6), got: 0 }, { n: 'Phone case', from: 'Online', d: D(-2), got: 1 }] }));

  A('library', 'home', 'Library Books', 'book-open', '#0f8a7e', 'Two books due back Thursday.',
    'Books and anything else you’ve borrowed from the library, with the due date. Soonest first, so you never pay a late fee.',
    'library books due date borrowed return late fees renew loans kids',
    records({ key: 'library', title: 'Library Books', fields: [['n', 'Title'], ['who', 'Whose card'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'back', on: 'Returned', note: 'Returned' }, count: '# books out', empty: 'No books out.',
      seed: [{ n: 'The Very Hungry Caterpillar', who: 'Leo', d: D(3), back: 0 }, { n: 'Where the Crawdads Sing', who: 'Me', d: D(3), back: 0 }, { n: 'Dinosaur encyclopedia', who: 'Ava', d: D(12), back: 0 }] }));

  A('lunchbox', 'home', 'Lunchbox Ideas', 'apple', '#e4532c', 'Something different for tomorrow’s lunch.',
    'Stuck on what to pack for lunch? Keep a list of lunches the family will actually eat and let it pick one, without repeating the last few.',
    'lunch lunchbox ideas kids school packed lunch work random pick',
    picker({ key: 'lunchbox', title: 'Lunchbox Ideas', sub: 'Your family’s favourites. It won’t repeat the last few.', button: 'Pick tomorrow’s lunch', items: ['Turkey and cheese wrap', 'Pasta salad', 'PB&J with apple slices', 'Hummus, pita and veggies', 'Leftover pizza', 'Cheese, crackers and grapes', 'Chicken noodle soup in a flask', 'Bagel with cream cheese'] }));

  A('guestprep', 'home', 'Guest Prep', 'house', '#c2417a', 'Fresh towels, clear the guest room.',
    'Everything to do before guests stay over, from fresh sheets to Wi-Fi details on the nightstand. Uncheck it for next time.',
    'guests guest room house guests overnight visitors prep checklist hosting sheets towels',
    checklist({ key: 'guestprep', title: 'Guest Prep', sub: 'Before someone stays over.', sections: [
      ['The room', ['Fresh sheets on the bed', 'Clear a drawer and some hangers', 'Phone charger by the bed', 'Wi-Fi details on the nightstand']],
      ['Bathroom', ['Clean towels out', 'Spare toothbrush and toiletries', 'Toilet paper stocked']],
      ['Kitchen', ['Breakfast food in', 'Coffee or tea they like', 'Ask about allergies']]] }));

  A('projectbudget', 'home', 'Project Budget', 'hammer', '#a16207', 'Bathroom redo: $3,200 of $4,000.',
    'Track the cost of a home project, item by item: materials, labour, the things you forgot. See the total against your budget as you go.',
    'project budget renovation remodel diy costs bathroom kitchen materials labour home improvement',
    records({ key: 'projectbudget', title: 'Project Budget', fields: [['n', 'Item'], ['a', 'Cost $', 'money'], ['k', 'Category']], group: 'k', right: 'a', total: { k: 'a', label: '$ spent on # items' }, empty: 'Add the first cost.',
      seed: [{ n: 'Tiles', a: 860, k: 'Materials' }, { n: 'Vanity', a: 540, k: 'Materials' }, { n: 'Paint and supplies', a: 120, k: 'Materials' }, { n: 'Plumber', a: 1200, k: 'Labour' }, { n: 'Tile installer', a: 480, k: 'Labour' }] }));

  A('boxes', 'home', 'Box Contents', 'layout-grid', '#7c5a3a', 'Which box has the winter coats?',
    'Number your boxes and list what’s in each one, for moving or for the attic and garage. Search when you need to find something.',
    'boxes box storage attic garage moving contents what is in which box labels bins',
    records({ key: 'boxes', title: 'Box Contents', fields: [['n', 'Box, e.g. Box 12'], ['w', 'Where it is'], ['c', 'What’s inside']], group: 'w', count: '# boxes', empty: 'Add your first box.',
      seed: [{ n: 'Box 1', w: 'Attic', c: 'Christmas lights, tree stand' }, { n: 'Box 2', w: 'Attic', c: 'Winter coats, scarves' }, { n: 'Box 3', w: 'Garage', c: 'Camping stove, lanterns' }, { n: 'Box 4', w: 'Garage', c: 'Kids’ old toys' }] }));

  A('lawncare', 'home', 'Lawn Care', 'sprout', '#178a4e', 'Mow Saturday, fertilize in April.',
    'Mowing, feeding, weeding and watering on a schedule. Each job shows when it’s next due, and you tick it off when it’s done.',
    'lawn care grass mowing mow fertilize weed seed yard garden schedule watering',
    records({ key: 'lawncare', title: 'Lawn Care', fields: [['n', 'Job'], ['d', 'Next due', 'date'], ['note', 'Note']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs', empty: 'Add a lawn job.',
      seed: [{ n: 'Mow the lawn', d: D(2), note: 'Blade at 3 inches', done: 0 }, { n: 'Fertilize', d: D(45), note: 'Spring feed', done: 0 }, { n: 'Weed the borders', d: D(7), note: '', done: 0 }, { n: 'Overseed bare patches', d: D(90), note: '', done: 0 }] }));

  A('holidaydecor', 'home', 'Holiday Decorating', 'sparkles', '#d93f4c', 'Lights up, wreath on the door.',
    'A checklist for decorating for the holidays, and another for taking it all down and packing it away so next year is easy.',
    'holiday decorations christmas decorating lights tree wreath checklist take down',
    checklist({ key: 'holidaydecor', title: 'Holiday Decorating', sub: 'Putting it up, and putting it away.', sections: [
      ['Putting up', ['Test the lights before hanging', 'Get the tree', 'Outdoor lights', 'Wreath on the door', 'Stockings']],
      ['Taking down', ['Wrap the lights around cardboard', 'Label the boxes', 'Toss broken ornaments', 'Write down what to buy next year']]] }));

  A('housesitter', 'home', 'House Sitter Notes', 'key', '#0f8a7e', 'Bins on Tuesday, water the ferns.',
    'Everything someone watching your house needs to know: alarm code, bins, plants, pets and who to call. Hand them your phone or share the app.',
    'house sitter house sitting notes instructions vacation away plants pets alarm bins neighbor',
    records({ key: 'housesitter', title: 'House Sitter Notes', fields: [['n', 'Heading, e.g. Bins'], ['v', 'Details']], count: 'For whoever watches the house.', empty: 'Add the first note.',
      seed: [{ n: 'Bins', v: 'Out Monday night, recycling every other week' }, { n: 'Plants', v: 'Water the ferns on Friday, a glass each' }, { n: 'Thermostat', v: 'Leave it at 62°F' }, { n: 'Mail', v: 'Bring it in and leave it on the hall table' }, { n: 'If anything goes wrong', v: 'Call Rosa next door, 555-0199' }] }));

  A('utilityaccounts', 'home', 'Utility Accounts', 'zap', '#ea580c', 'Account numbers for power, water, internet.',
    'Your utility and service providers with account numbers and phone numbers, so a power cut or a billing question takes one look.',
    'utilities utility accounts account numbers electric gas water internet phone providers bills',
    records({ key: 'utilityaccounts', title: 'Utility Accounts', fields: [['n', 'Service, e.g. Electric'], ['co', 'Company'], ['acct', 'Account #'], ['p', 'Phone', 'tel']], count: '# accounts', empty: 'Add your first account.',
      seed: [{ n: 'Electric', co: 'City Power', acct: '4410 2290 17', p: '555-0120' }, { n: 'Water', co: 'County Water', acct: 'W-88213', p: '555-0122' }, { n: 'Internet', co: 'FiberNet', acct: '0039 1182', p: '555-0130' }] }));

  A('recipestotry', 'home', 'Recipes to Try', 'notebook-pen', '#b45309', 'That curry from the video.',
    'Save recipes you want to try, with where you saw them. When you make one, rate it, and the good ones are easy to find again.',
    'recipes to try cooking ideas saved bookmarks new dishes rating kitchen',
    records({ key: 'recipestotry', title: 'Recipes to Try', fields: [['n', 'Recipe'], ['src', 'Where you saw it'], ['r', 'Stars, once made', 'stars']], toggle: { k: 'made', on: 'Made it', note: 'Made' }, count: '# recipes', empty: 'Add a recipe to try.',
      seed: [{ n: 'Thai green curry', src: 'Cooking video', r: '', made: 0 }, { n: 'Sheet-pan gnocchi', src: 'Maya', r: '', made: 0 }, { n: 'Banana bread', src: 'Grandma’s card', r: 5, made: 1 }] }));

  /* ---------------- Health and habits ---------------- */

  A('restinghr', 'health', 'Resting Heart Rate', 'heart-pulse', '#d93f4c', '62 bpm this morning.',
    'Log your resting heart rate each morning from your watch or by counting. A steady drop often means you’re getting fitter, and a sudden rise can mean you need rest.',
    'resting heart rate pulse bpm fitness health watch morning log trend',
    numlog({ key: 'restinghr', title: 'Resting Heart Rate', placeholder: 'bpm', unit: 'bpm', latest: 'This morning', seed: [[7, 66], [6, 65], [5, 64], [4, 66], [3, 63], [2, 62], [1, 62]] }));

  A('pregnancy', 'health', 'Pregnancy Weeks', 'baby', '#c2417a', 'Week 24. Second trimester.',
    'Enter your due date and it shows how many weeks along you are, the trimester and how many days to go.',
    'pregnancy pregnant due date weeks trimester baby countdown expecting',
    {
      css: `${big}${fieldCss}.bar{height:12px;border-radius:6px;background:rgba(35,32,27,.08);margin:14px 0 8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--accent)}`,
      body: `<h1>Pregnancy Weeks</h1><div class="card big"><span class="mute" id="tri"></span><b id="wk"></b><div class="bar"><i id="bar"></i></div><span class="mute" id="left"></span></div><div class="fl"><label class="w">Due date<input id="due" type="date"></label></div>`,
      js: `let s = load('pregnancy', { due: '${D(112)}' });
function render() { $('due').value = s.due; const left = daysBetween(new Date(), s.due), along = 280 - left, w = Math.floor(along / 7), d = along % 7;
  $('wk').textContent = along < 0 ? '–' : 'Week ' + w + (d ? ' + ' + d : ''); $('tri').textContent = along < 0 ? '' : w < 13 ? 'First trimester' : w < 27 ? 'Second trimester' : 'Third trimester';
  $('bar').style.width = Math.min(1, Math.max(0, along / 280)) * 100 + '%'; $('left').textContent = left > 0 ? dd(left) + ' to go' : left === 0 ? 'Due today' : dd(-left) + ' past the due date'; }
$('due').onchange = () => { if ($('due').value) { s.due = $('due').value; keep('pregnancy', s); render(); } };
render();`,
    });

  A('contractions', 'health', 'Contraction Timer', 'timer', '#d93f4c', '5 minutes apart, 1 minute long.',
    'Tap when a contraction starts and when it stops. It shows how long each lasts and how far apart they are, the numbers your midwife or doctor will ask for.',
    'contraction timer labor labour pregnancy birth contractions apart duration midwife hospital',
    {
      css: `${big}.st{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.st div{padding:14px;text-align:center}.st b{display:block;font:600 24px var(--serif)}.st small{color:var(--mute);font-size:13px}.on{background:var(--accent);color:#fff}`,
      body: `<h1>Contraction Timer</h1><button class="primary" id="go" style="width:100%;min-height:90px;font-size:22px;margin-top:16px"></button><div class="st" id="st"></div><div class="list" id="list"></div><button id="clear" style="width:100%;margin-top:14px">Clear all</button>`,
      js: timing + `let s = load('contractions', [{ a: Date.now() - 16 * 6e4, b: Date.now() - 15 * 6e4 }, { a: Date.now() - 11 * 6e4, b: Date.now() - 10 * 6e4 + 5e3 }, { a: Date.now() - 6 * 6e4, b: Date.now() - 5 * 6e4 + 1e4 }]);
const mm = (ms) => mmss(Math.round(ms / 1000));
function render() {
  const open = s.length && !s[s.length - 1].b; $('go').textContent = open ? 'Stopped (' + mm(Date.now() - s[s.length - 1].a) + ')' : 'Contraction started';
  const done = s.filter((x) => x.b).slice(-6), gaps = done.slice(1).map((x, i) => x.a - done[i].a), avg = (l) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
  $('st').innerHTML = '<div class="card"><b>' + (gaps.length ? mm(avg(gaps)) : '–') + '</b><small>apart, on average</small></div><div class="card"><b>' + (done.length ? mm(avg(done.map((x) => x.b - x.a))) : '–') + '</b><small>long, on average</small></div>';
  $('list').innerHTML = s.slice().reverse().map((x, i, r) => '<div class="card item"><div class="t"><b>' + hm(x.a) + (x.b ? ' · ' + mm(x.b - x.a) + ' long' : ' · going') + '</b>' + (r[i + 1] ? '<small>' + mm(x.a - r[i + 1].a) + ' after the one before</small>' : '') + '</div></div>').join('');
}
$('go').onclick = () => { const l = s[s.length - 1]; if (l && !l.b) l.b = Date.now(); else s.push({ a: Date.now(), b: 0 }); keep('contractions', s); render(); };
$('clear').onclick = () => { if (confirm('Clear every contraction?')) { s = []; keep('contractions', s); render(); } };
render(); setInterval(render, 1000);`,
    });

  A('measurements', 'health', 'Body Measurements', 'ruler', '#6550e8', 'Waist down an inch since March.',
    'Log your waist, hips, chest and arms now and then. It shows the change since your first entry, which often tells you more than the scale.',
    'body measurements waist hips chest arms inches tape fitness progress weight loss',
    records({ key: 'measurements', title: 'Body Measurements', fields: [['d', 'Date', 'date'], ['waist', 'Waist', 'number', ' in waist'], ['hips', 'Hips', 'number', ' in hips'], ['chest', 'Chest', 'number', ' in chest']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Add your first measurements.',
      seed: [{ d: D(-90), waist: 36, hips: 41, chest: 42 }, { d: D(-45), waist: 35.5, hips: 40.5, chest: 41.5 }, { d: D(-3), waist: 35, hips: 40, chest: 41.5 }] }));

  A('labs', 'health', 'Lab Results', 'stethoscope', '#0f8a7e', 'Cholesterol 182, down from 205.',
    'Keep your blood test and lab results in one place: cholesterol, A1C, vitamin D and the rest. Compare with last time before your appointment.',
    'lab results blood test cholesterol a1c vitamin d thyroid health records doctor numbers',
    records({ key: 'labs', title: 'Lab Results', fields: [['n', 'Test, e.g. Cholesterol'], ['v', 'Result'], ['d', 'Date', 'date']], group: 'n', sort: { k: 'd', desc: true }, count: '# results', empty: 'Add a lab result.',
      seed: [{ n: 'Total cholesterol', v: '182 mg/dL', d: D(-20) }, { n: 'Total cholesterol', v: '205 mg/dL', d: D(-380) }, { n: 'A1C', v: '5.4%', d: D(-20) }, { n: 'Vitamin D', v: '32 ng/mL', d: D(-20) }] }));

  A('vaccines', 'health', 'Vaccination Record', 'heart', '#2f6fe4', 'When was my last tetanus shot?',
    'Your family’s vaccinations with the date and any booster due. Handy for travel, school forms and doctor visits.',
    'vaccines vaccination record shots immunization tetanus flu covid booster travel school',
    records({ key: 'vaccines', title: 'Vaccination Record', fields: [['n', 'Vaccine'], ['who', 'Who'], ['d', 'Date given', 'date'], ['next', 'Booster due']], group: 'who', sort: { k: 'd', desc: true }, count: '# vaccines', empty: 'Add a vaccine.',
      seed: [{ n: 'Flu shot', who: 'Me', d: D(-60), next: 'Next fall' }, { n: 'Tetanus (Tdap)', who: 'Me', d: D(-1500), next: 'In 2031' }, { n: 'MMR, 2nd dose', who: 'Ava', d: D(-700), next: '' }] }));

  A('skincare', 'health', 'Skincare Routine', 'sun', '#ca8a04', 'Cleanser, serum, moisturizer, SPF.',
    'Your morning and evening skincare steps in order, to tick off as you go. Uncheck everything to start fresh tomorrow.',
    'skincare skin care routine morning night evening spf sunscreen moisturizer serum steps',
    checklist({ key: 'skincare', title: 'Skincare Routine', sub: 'In order. Uncheck everything tomorrow.', sections: [['Morning', ['Cleanser', 'Vitamin C serum', 'Moisturizer', 'Sunscreen SPF 30+']], ['Evening', ['Remove makeup', 'Cleanser', 'Retinol (3 nights a week)', 'Night cream']]] }));

  A('therapynotes', 'health', 'Therapy Notes', 'message-circle', '#6550e8', 'Things to bring up on Thursday.',
    'Jot things down as they come up during the week, so you remember them in your next therapy or counselling session. Tick them off once you’ve talked about them.',
    'therapy counselling counseling notes session mental health topics therapist talk about',
    records({ key: 'therapynotes', title: 'Therapy Notes', fields: [['n', 'Something to bring up'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Talked about', note: 'Talked about it' }, count: '# notes', empty: 'Write down what’s on your mind.', stamp: '',
      seed: [{ n: 'Feeling stretched at work since the reorg', d: D(-4), done: 0 }, { n: 'The call with Dad went better', d: D(-2), done: 0 }, { n: 'Sleep has been off', d: D(-10), done: 1 }] }));

  A('goals', 'health', 'Yearly Goals', 'target', '#178a4e', 'Read 20 books: 14 done.',
    'Your goals for the year, each with a number to hit. Add progress as you go and see how far along you are compared with how far through the year it is.',
    'goals goal new year resolutions yearly targets progress tracker habits personal',
    {
      css: `.g{padding:14px 16px}.g .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.g small{color:var(--mute)}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);margin:10px 0 6px;overflow:hidden;position:relative}.bar i{display:block;height:100%;background:var(--accent)}.bar u{position:absolute;top:0;bottom:0;width:2px;background:var(--fg);opacity:.5}
.g .r{display:flex;gap:8px;margin-top:8px}.g .r button{min-height:38px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}.ahead{color:#178a4e}.behind{color:#b8441f}`,
      body: `<h1>Yearly Goals</h1><div class="mute" id="sub"></div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Goal, e.g. Read books"><input id="t" type="number" min="1" placeholder="Target number"><button class="primary">Add</button></form>`,
      js: `let s = load('goals', [{ n: 'Read books', t: 20, v: 14 }, { n: 'Run 300 miles', t: 300, v: 236 }, { n: 'Try new recipes', t: 24, v: 9 }, { n: 'Save $5,000', t: 5000, v: 4200 }]);
function render() {
  const now = new Date(), yr = (now - new Date(now.getFullYear(), 0, 1)) / (365 * 864e5);
  $('sub').textContent = Math.round(yr * 100) + '% of the way through ' + now.getFullYear() + '. The line shows where you’d be on pace.';
  $('list').innerHTML = s.map((g, i) => { const p = Math.min(1, g.v / g.t), diff = p - yr;
    return '<div class="card g"><div class="h"><b>' + esc(g.n) + '</b><span>' + g.v.toLocaleString() + ' / ' + g.t.toLocaleString() + '</span></div><div class="bar"><i style="width:' + p * 100 + '%"></i><u style="left:' + yr * 100 + '%"></u></div><small class="' + (p >= 1 ? 'ahead' : diff >= 0 ? 'ahead' : 'behind') + '">' + (p >= 1 ? 'Done!' : diff >= 0 ? 'Ahead of pace' : 'Behind pace') + '</small><div class="r"><button class="primary" data-a="' + i + '">+1</button><button data-o="' + i + '">Add more…</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a goal for the year.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.a && s[d.a]) s[d.a].v++; if (d.o && s[d.o]) { const v = parseFloat(prompt('How much to add?')); if (v) s[d.o].v = Math.max(0, s[d.o].v + v); } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('goals', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), t = +$('t').value; if (!n || !t) return; s.push({ n, t, v: 0 }); $('n').value = $('t').value = ''; keep('goals', s); render(); };
render();`,
    });

  A('journal', 'health', 'Daily Journal', 'notebook', '#7c5a3a', 'A few lines a day.',
    'A simple diary: one entry a day, with a gentle prompt if you’re stuck. Scroll back through past days any time.',
    'journal diary daily writing entries reflect notes day life private',
    {
      css: `.today{padding:16px;margin-top:16px}.today textarea{font:inherit;width:100%;min-height:140px;border:0;background:none;color:var(--fg);outline:none;resize:vertical;margin-top:6px;font-family:var(--serif);font-size:19px;line-height:1.45}.day{padding:14px 16px}.day b{font:600 16px var(--serif)}.day p{margin:6px 0 0;white-space:pre-wrap}.pr{font-style:italic}`,
      body: `<h1>Daily Journal</h1><div class="card today"><b id="dt"></b><div class="mute pr" id="pr"></div><textarea id="t" placeholder="Write a few lines…"></textarea><div class="mute" id="saved" style="font-size:13px"></div></div><div class="list" id="list"></div>`,
      js: `const P = ['What went well today?', 'What’s on your mind?', 'What are you looking forward to?', 'What did you learn today?', 'Who made your day better?', 'What would you do differently?', 'What made you laugh?'];
let s = load('journal', { '${D(-1)}': 'Quiet day. Finished the shelves in the hall and they look great. Pizza with the kids.', '${D(-3)}': 'Hard meeting in the morning, but a good walk at lunch reset things.' });
function render() { const k = dayKey(); $('dt').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); $('pr').textContent = P[new Date().getDate() % P.length]; if (document.activeElement !== $('t')) $('t').value = s[k] || '';
  $('list').innerHTML = Object.keys(s).filter((d) => d !== k && s[d]).sort().reverse().map((d) => '<div class="card day"><b>' + toDate(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + '</b><p>' + esc(s[d]) + '</p></div>').join(''); }
let tm; $('t').oninput = () => { s[dayKey()] = $('t').value; clearTimeout(tm); tm = setTimeout(() => { keep('journal', s); $('saved').textContent = 'Saved'; }, 500); };
render();`,
    });

  A('workoutplan', 'health', 'Workout Plan', 'dumbbell', '#4338ca', 'Monday legs, Wednesday arms.',
    'Your weekly workout plan, day by day. Tick off each exercise as you do it, and uncheck everything to start the next week.',
    'workout plan weekly schedule gym routine exercises training split program days',
    checklist({ key: 'workoutplan', title: 'Workout Plan', sub: 'Uncheck everything each Monday.', sections: [['Monday · legs', ['Squats 3 × 8', 'Lunges 3 × 10', 'Calf raises 3 × 15']], ['Wednesday · upper body', ['Push-ups 3 × 12', 'Rows 3 × 10', 'Shoulder press 3 × 10']], ['Friday · cardio and core', ['Run or bike 30 min', 'Plank 3 × 45 sec', 'Crunches 3 × 15']]] }));

  A('personalbests', 'health', 'Personal Bests', 'trophy', '#e4532c', 'Deadlift 225 lb. 5K in 24:10.',
    'Your best lifts, fastest times and longest distances, with the date you set each one. Update it when you beat it.',
    'personal best records pr pb lifting running fastest heaviest fitness achievements',
    records({ key: 'personalbests', title: 'Personal Bests', fields: [['n', 'What, e.g. 5K'], ['v', 'Best'], ['d', 'Set on', 'date']], right: 'v', sort: { k: 'd', desc: true }, count: '# records', empty: 'Add your first personal best.',
      seed: [{ n: 'Deadlift', v: '225 lb', d: D(-12) }, { n: '5K', v: '24:10', d: D(-40) }, { n: 'Plank', v: '3:05', d: D(-5) }, { n: 'Pull-ups', v: '8 in a row', d: D(-70) }] }));

  A('eyerx', 'health', 'Eye Prescription', 'lightbulb', '#0e7490', 'Your glasses and contact lens numbers.',
    'Your glasses and contact lens prescriptions, written down for ordering online. Ask your optician for the pupillary distance (PD) too.',
    'eye prescription glasses contacts contact lenses optician pd sphere cylinder axis vision order online',
    records({ key: 'eyerx', title: 'Eye Prescription', fields: [['n', 'Line, e.g. Right eye (OD)'], ['v', 'Numbers']], count: 'From your last eye test.', empty: 'Add your prescription.',
      seed: [{ n: 'Right eye (OD)', v: 'SPH −2.25 · CYL −0.50 · AXIS 180' }, { n: 'Left eye (OS)', v: 'SPH −2.00 · CYL −0.75 · AXIS 170' }, { n: 'Pupillary distance', v: '63 mm' }, { n: 'Contacts', v: 'Base curve 8.6, diameter 14.2' }, { n: 'Tested', v: 'March, next test in 2 years' }] }));

  A('c25k', 'health', 'Couch to 5K', 'footprints', '#178a4e', 'Week 3, run 2. You’ve got this.',
    'A nine-week plan that takes you from walking to running 5K, three runs a week. Tick off each run as you do it.',
    'couch to 5k c25k running beginner plan program run walk weeks training',
    checklist({ key: 'c25k', title: 'Couch to 5K', sub: 'Three runs a week. Warm up with a 5-minute walk each time.', sections: [
      ['Week 1', ['Run 1: 60 s run, 90 s walk × 8', 'Run 2: same', 'Run 3: same']], ['Week 2', ['Run 1: 90 s run, 2 min walk × 6', 'Run 2: same', 'Run 3: same']],
      ['Week 3', ['Run 1: 90 s, 3 min run, with walks, × 2', 'Run 2: same', 'Run 3: same']], ['Week 4', ['Run 1: 3, 5, 3, 5 min runs with walks', 'Run 2: same', 'Run 3: same']],
      ['Week 5', ['Run 1: 5 min × 3', 'Run 2: 8 min × 2', 'Run 3: 20 min, no walking']], ['Week 6', ['Run 1: 5, 8, 5 min', 'Run 2: 10 min × 2', 'Run 3: 25 min']],
      ['Week 7', ['Run 1: 25 min', 'Run 2: 25 min', 'Run 3: 25 min']], ['Week 8', ['Run 1: 28 min', 'Run 2: 28 min', 'Run 3: 28 min']], ['Week 9', ['Run 1: 30 min', 'Run 2: 30 min', 'Run 3: 30 min, that’s 5K!']]] }));

  A('firstaid', 'health', 'First Aid Basics', 'heart-pulse', '#d93f4c', 'What to do for burns, cuts and choking.',
    'Plain first aid steps for everyday injuries: cuts, burns, nosebleeds, sprains and choking. Not a replacement for training, and call 911 in an emergency.',
    'first aid basics cuts burns nosebleed sprain choking emergency injury help guide',
    ref({ title: 'First Aid Basics', sub: 'In an emergency, call 911 first.', note: 'A guide only. A first aid course is the best way to be ready.', sections: [
      ['Cuts and scrapes', [['Bleeding', 'Press firmly with a clean cloth for 10 minutes without peeking'], ['Cleaning', 'Rinse with clean water, then cover with a bandage'], ['Get help if', 'It won’t stop bleeding, is deep or gaping, or from an animal bite']]],
      ['Burns', [['Minor burn', 'Cool under running water for 20 minutes. No ice, no butter'], ['Cover', 'Loosely with cling film or a clean dressing'], ['Get help if', 'Larger than your palm, on the face or hands, or the skin is white or charred']]],
      ['Other', [['Nosebleed', 'Sit up, lean forward, pinch the soft part of the nose for 10 minutes'], ['Sprain', 'Rest, ice wrapped in a cloth for 20 minutes, compress, raise it'], ['Choking adult', 'Encourage coughing. If they can’t, 5 back blows, then 5 abdominal thrusts, and call 911']]]] }));

  A('doctorqs', 'health', 'Questions for the Doctor', 'stethoscope', '#2f6fe4', 'Don’t forget to ask about the rash.',
    'Write down questions as you think of them before an appointment, then tick each one off as you ask it. Add the answer so you remember it.',
    'doctor questions appointment ask list health visit physician notes answers',
    records({ key: 'doctorqs', title: 'Questions for the Doctor', fields: [['n', 'Question'], ['a', 'Answer, once asked']], toggle: { k: 'asked', on: 'Asked', note: 'Asked' }, count: '# questions', empty: 'Add a question to ask.',
      seed: [{ n: 'Is the rash on my arm anything to worry about?', a: '', asked: 0 }, { n: 'Should I keep taking vitamin D in summer?', a: '', asked: 0 }, { n: 'When is my next blood test due?', a: 'In 6 months', asked: 1 }] }));

  A('doselog', 'health', 'Dose Log', 'pill', '#a63fc9', 'Ibuprofen at 2 pm. Next at 8.',
    'Log each dose of as-needed medicine like pain relief or fever reducer. It shows when the last dose was and when the next one is allowed, by the gap you set. Always follow the label.',
    'dose log medicine medication ibuprofen tylenol acetaminophen as needed when next dose kids fever pain',
    {
      css: `.m{padding:14px 16px}.m .h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.m b{font-size:18px}.m small{color:var(--mute)}.ok{color:#178a4e;font-weight:600}.wait{color:#b8441f;font-weight:600}.m .r{display:flex;gap:8px;margin-top:10px}.m .r button{min-height:40px;padding:6px 12px}.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Dose Log</h1><div class="mute">Always follow the label or your doctor.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Medicine, e.g. Ibuprofen"><input id="g" type="number" min="1" step="0.5" placeholder="Hours between doses"><button class="primary">Add</button></form>`,
      js: timing + `let s = load('doselog', [{ n: 'Ibuprofen', g: 6, log: [Date.now() - 3 * 36e5] }, { n: 'Acetaminophen', g: 4, log: [Date.now() - 5 * 36e5] }]);
function render() {
  $('list').innerHTML = s.map((m, i) => { const last = m.log[m.log.length - 1], next = last ? last + m.g * 36e5 : 0, ok = !last || Date.now() >= next, today = m.log.filter((t) => Date.now() - t < 864e5).length;
    return '<div class="card m"><div class="h"><b>' + esc(m.n) + '</b><span class="' + (ok ? 'ok' : 'wait') + '">' + (ok ? 'OK to take' : 'Next at ' + hm(next)) + '</span></div><small>' + (last ? 'Last dose ' + hm(last) + (new Date(last).toDateString() !== new Date().toDateString() ? ', ' + short(last) : '') : 'No doses yet') + ' · every ' + m.g + 'h · ' + today + ' in the last 24h</small><div class="r"><button class="primary" data-t="' + i + '">Took a dose</button><button data-u="' + i + '">Undo</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div></div>'; }).join('') || '<p class="empty">Add a medicine.</p>';
}
$('list').onclick = (e) => { const d = e.target.dataset; if (d.t && s[d.t]) s[d.t].log.push(Date.now()); if (d.u && s[d.u]) s[d.u].log.pop(); if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); s.forEach((m) => (m.log = m.log.filter((t) => Date.now() - t < 7 * 864e5))); keep('doselog', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.push({ n, g: +$('g').value || 6, log: [] }); $('n').value = $('g').value = ''; keep('doselog', s); render(); };
render(); setInterval(render, 60000);`,
    });

  /* ---------------- Money ---------------- */

  A('taxdocs', 'money', 'Tax Documents', 'file-text', '#4338ca', 'W-2 in. Still waiting on the 1099.',
    'A checklist of the forms and receipts to gather before you do your taxes. Tick each one off as it arrives, and add your own.',
    'tax taxes documents checklist w2 1099 forms receipts deductions filing irs return',
    checklist({ key: 'taxdocs', title: 'Tax Documents', sub: 'Gather these before you file.', sections: [
      ['Income', ['W-2 from each job', '1099s for freelance work', '1099-INT and 1099-DIV from banks', 'Records of other income']],
      ['Deductions', ['Mortgage interest (1098)', 'Property tax bills', 'Charity donation receipts', 'Student loan interest (1098-E)', 'Childcare costs']],
      ['Other', ['Last year’s return', 'Health insurance forms (1095)', 'Bank details for the refund']]] }));

  A('tripsplit', 'money', 'Group Trip Costs', 'users', '#178a4e', 'Who paid what, and who owes whom.',
    'On a group trip, log each shared cost and who paid it. It works out the fewest payments to settle up, so nobody has to do the maths.',
    'group trip costs split expenses friends travel who owes settle up shared vacation holiday',
    {
      css: `${seg}${sel}.st{padding:14px 16px;margin-top:16px}.st h2{font:600 19px var(--serif);margin:0 0 6px}.st div{display:flex;justify-content:space-between;padding:5px 0;border-top:1px solid var(--rule)}.amt{font-weight:600;white-space:nowrap}.add{flex-wrap:wrap}.add input,.add select{flex:1 1 40%;min-width:0}h3{font:600 18px var(--serif);margin:20px 0 0}`,
      body: `<h1>Group Trip Costs</h1><div class="mute" id="sub"></div><div class="card st" id="settle"></div><h3>Costs</h3><div class="list" id="list"></div>
<form class="add" id="f"><input id="n" placeholder="What, e.g. Cabin"><input id="a" type="number" step="0.01" min="0" placeholder="$"><select id="who" aria-label="Paid by"></select><button class="primary">Add</button></form><form class="add" id="fp"><input id="p" placeholder="Add a person"><button>Add</button></form>`,
      js: money + `let s = load('tripsplit', { ppl: ['Sam', 'Alex', 'Jo', 'Priya'], items: [{ n: 'Cabin', a: 840, who: 'Sam' }, { n: 'Groceries', a: 186.4, who: 'Jo' }, { n: 'Gas', a: 92, who: 'Alex' }, { n: 'Dinner out', a: 214, who: 'Sam' }] });
function settle() { const tot = s.items.reduce((a, x) => a + x.a, 0), each = tot / (s.ppl.length || 1), bal = s.ppl.map((p) => [p, s.items.filter((x) => x.who === p).reduce((a, x) => a + x.a, 0) - each]);
  const cr = bal.filter((b) => b[1] > 0.005).sort((a, b) => b[1] - a[1]), db = bal.filter((b) => b[1] < -0.005).sort((a, b) => a[1] - b[1]), out = [];
  while (cr.length && db.length) { const m = Math.min(cr[0][1], -db[0][1]); out.push([db[0][0], cr[0][0], m]); cr[0][1] -= m; db[0][1] += m; if (cr[0][1] < 0.005) cr.shift(); if (db[0][1] > -0.005) db.shift(); }
  return [tot, each, out]; }
function render() {
  const [tot, each, out] = settle(); $('sub').textContent = $$(tot) + ' in all, ' + $$(each) + ' each';
  $('settle').innerHTML = '<h2>To settle up</h2>' + (out.map(([a, b, m]) => '<div><span>' + esc(a) + ' pays ' + esc(b) + '</span><span class="amt">' + $$(m) + '</span></div>').join('') || '<div><span class="mute">All square.</span></div>');
  $('list').innerHTML = s.items.map((x, i) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>Paid by ' + esc(x.who) + '</small></div><span class="amt">' + $$(x.a) + '</span><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').join('');
  $('who').innerHTML = s.ppl.map((p) => '<option>' + esc(p) + '</option>').join('');
}
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.items.splice(x, 1); keep('tripsplit', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim() || 'Cost', a = +$('a').value; if (!a || !$('who').value) return; s.items.push({ n, a, who: $('who').value }); $('n').value = $('a').value = ''; keep('tripsplit', s); render(); };
$('fp').onsubmit = (e) => { e.preventDefault(); const p = $('p').value.trim(); if (!p || s.ppl.includes(p)) return; s.ppl.push(p); $('p').value = ''; keep('tripsplit', s); render(); };
render();`,
    });

  A('nospend', 'money', 'No-Spend Days', 'calendar-check', '#3f7d3a', '12 no-spend days this month.',
    'Tap each day you don’t spend anything beyond the essentials. The month fills in as a calendar, and it counts your streak.',
    'no spend challenge days saving money frugal budget calendar streak month',
    {
      css: `${big}.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:16px;text-align:center}.cal small{color:var(--mute);font-size:12px}.cal button{min-height:42px;padding:0;font-size:15px}.cal button.on{background:var(--accent);color:#fff}.cal button.today{box-shadow:inset 0 0 0 2px var(--accent)}.cal button:disabled{opacity:.35}`,
      body: `<h1>No-Spend Days</h1><div class="card big"><span class="mute" id="mo"></span><b id="n"></b><span class="mute" id="st"></span></div><div class="mute" style="margin-top:14px;font-size:14px">Tap a day you didn’t spend.</div><div class="cal" id="cal"></div>`,
      js: `let s = load('nospend', (() => { const o = {}; [1, 2, 4, 5, 6, 9, 10, 12].forEach((n) => { if (n <= 20) o[dayKey(daysAgo(n))] = 1; }); return o; })());
function render() {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  let n = 0, h = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => '<small>' + d + '</small>').join('') + '<span></span>'.repeat(lead);
  for (let d = 1; d <= days; d++) { const k = dayKey(new Date(y, m, d)), on = s[k]; if (on) n++; h += '<button data-k="' + k + '" class="' + (on ? 'on' : '') + (d === now.getDate() ? ' today' : '') + '"' + (d > now.getDate() ? ' disabled' : '') + '>' + d + '</button>'; }
  let streak = 0; const d = new Date(); if (!s[dayKey(d)]) d.setDate(d.getDate() - 1); while (s[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
  $('cal').innerHTML = h; $('n').textContent = n; $('mo').textContent = 'No-spend days in ' + now.toLocaleDateString(undefined, { month: 'long' }); $('st').textContent = streak ? 'Current streak: ' + dd(streak) : 'Start a streak today';
}
$('cal').onclick = (e) => { const k = e.target.dataset.k; if (k) { if (s[k]) delete s[k]; else s[k] = 1; keep('nospend', s); render(); } };
render();`,
    });

  A('coupons', 'money', 'Coupons', 'tag', '#e4532c', '20% off at the hardware store, ends Friday.',
    'Coupons, promo codes and vouchers with their expiry dates. Soonest to expire first, so you use them before they’re gone.',
    'coupons promo codes vouchers discount deals expiry expire save money shopping',
    records({ key: 'coupons', title: 'Coupons', fields: [['n', 'Deal, e.g. 20% off'], ['st', 'Store'], ['code', 'Code'], ['d', 'Expires', 'date']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', toggle: { k: 'used', on: 'Used', note: 'Used' }, count: '# coupons', empty: 'Add a coupon.',
      seed: [{ n: '20% off one item', st: 'Hardware store', code: 'SAVE20', d: D(2), used: 0 }, { n: '$10 off $50', st: 'Grocery store', code: '', d: D(9), used: 0 }, { n: 'Free coffee', st: 'Café app', code: 'Birthday reward', d: D(20), used: 0 }] }));

  A('loyalty', 'money', 'Loyalty Cards', 'credit-card', '#a63fc9', 'Your rewards numbers, without the plastic.',
    'Membership and rewards numbers for the shops, airlines and hotels you use, so you can give the number at the till without carrying every card.',
    'loyalty cards rewards membership numbers points frequent flyer hotel store club card wallet',
    records({ key: 'loyalty', title: 'Loyalty Cards', fields: [['n', 'Store or program'], ['num', 'Number'], ['note', 'Note']], count: '# cards', empty: 'Add a rewards number.',
      seed: [{ n: 'Grocery rewards', num: '4402 1188 9921', note: 'Phone number also works' }, { n: 'Airline miles', num: 'MX 220 991 044', note: '' }, { n: 'Pharmacy', num: '88013372', note: '' }] }));

  A('donations', 'money', 'Donations', 'heart', '#d93f4c', '$640 given this year.',
    'Log what you give to charity, with the date and organisation. It adds up the year for your tax return, and reminds you to keep the receipt.',
    'donations charity giving charitable tax deduction receipts nonprofit church tithe year total',
    records({ key: 'donations', title: 'Donations', fields: [['n', 'Organisation'], ['a', 'Amount $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, total: { k: 'a', label: '$ given in # donations' }, empty: 'Add a donation.',
      seed: [{ n: 'Food bank', a: 200, d: D(-15) }, { n: 'Animal shelter', a: 100, d: D(-60) }, { n: 'School fundraiser', a: 40, d: D(-90) }, { n: 'Red Cross', a: 300, d: D(-200) }] }));

  A('carexpenses', 'money', 'Car Costs', 'car', '#2f6fe4', 'The car cost $2,840 this year.',
    'Every cost of running your car in one place: repairs, insurance, registration, tires, parking. See what it really costs you.',
    'car costs expenses running cost repairs insurance registration tires parking vehicle total',
    records({ key: 'carexpenses', title: 'Car Costs', fields: [['n', 'What'], ['a', 'Cost $', 'money'], ['d', 'Date', 'date']], right: 'a', sort: { k: 'd', desc: true }, total: { k: 'a', label: '$ across # costs' }, empty: 'Add a car cost.',
      seed: [{ n: 'Insurance, 6 months', a: 690, d: D(-30) }, { n: 'New tires', a: 620, d: D(-80) }, { n: 'Oil change', a: 75, d: D(-40) }, { n: 'Registration', a: 145, d: D(-150) }, { n: 'Brake pads', a: 310, d: D(-200) }] }));

  A('utilitybills', 'money', 'Utility Bills', 'zap', '#ea580c', 'Electric bill $118, up from $94.',
    'Log your electric, gas or water bill each month. The trend line shows the seasons and the spikes, and the average helps you budget.',
    'utility bills electric gas water monthly cost trend energy budget',
    numlog({ key: 'utilitybills', title: 'Utility Bills', placeholder: '$', unit: '', days: 365, latest: 'Latest bill, $', note: 'Which bill, e.g. Electric', seed: [[150, 82, 'Electric'], [120, 88, 'Electric'], [90, 104, 'Electric'], [60, 112, 'Electric'], [30, 94, 'Electric'], [1, 118, 'Electric']] }));

  A('insurancecards', 'money', 'Insurance Policies', 'briefcase', '#0f8a7e', 'Policy numbers and who to call.',
    'Your health, car, home and life insurance policies with the policy number, renewal date and claims phone number.',
    'insurance policies policy numbers health car auto home renters life claims phone renewal',
    records({ key: 'insurancecards', title: 'Insurance Policies', fields: [['n', 'Type, e.g. Car'], ['co', 'Insurer'], ['num', 'Policy #'], ['p', 'Claims phone', 'tel'], ['d', 'Renews', 'date']], sort: { k: 'd' }, count: '# policies', empty: 'Add a policy.',
      seed: [{ n: 'Car', co: 'Safe Auto Co', num: 'CA-55102-88', p: '555-0150', d: D(64) }, { n: 'Home', co: 'Hearth Mutual', num: 'HM 9921 40', p: '555-0151', d: D(200) }, { n: 'Health', co: 'Blue Plan', num: 'XJP 88120 01', p: '555-0152', d: D(14) }] }));

  A('creditscore', 'money', 'Credit Score', 'chart-line', '#178a4e', '742, up 18 points.',
    'Note your credit score each month from your bank or card app. The trend shows whether paying down cards and paying on time is moving the number.',
    'credit score fico rating monthly trend loans mortgage improve',
    numlog({ key: 'creditscore', title: 'Credit Score', placeholder: 'Score', unit: '', days: 365, latest: 'Latest score', seed: [[150, 708], [120, 715], [90, 724], [60, 724], [30, 731], [1, 742]] }));

  A('monthlybudget', 'money', 'Monthly Budget', 'wallet', '#4338ca', '$4,200 in, $3,650 planned, $550 spare.',
    'Plan the month: list your income, then your bills and spending categories. It shows what’s left over to save, before the month even starts.',
    'monthly budget plan income expenses bills categories leftover save planner money',
    {
      css: `${big}${sel}h2{font:600 18px var(--serif);margin:20px 0 0}.amt{font-weight:600}.neg{color:#b8441f}.add{flex-wrap:wrap}.add input,.add select{flex:1 1 30%;min-width:0}`,
      body: `<h1>Monthly Budget</h1><div class="card big"><span class="mute">Left over</span><b id="left"></b><span class="mute" id="sub"></span></div><h2>Income</h2><div class="list" id="in"></div><h2>Planned spending</h2><div class="list" id="out"></div>
<form class="add" id="f"><input id="n" placeholder="Name"><input id="a" type="number" step="1" min="0" placeholder="$ a month"><select id="k"><option value="out">Spending</option><option value="in">Income</option></select><button class="primary">Add</button></form>`,
      js: money + `let s = load('monthlybudget', [['Paycheck', 3800, 'in'], ['Side job', 400, 'in'], ['Rent', 1650, 'out'], ['Groceries', 600, 'out'], ['Car and gas', 420, 'out'], ['Utilities', 220, 'out'], ['Phone and internet', 130, 'out'], ['Eating out', 250, 'out'], ['Subscriptions', 80, 'out'], ['Fun money', 300, 'out']].map(([n, a, k]) => ({ n, a, k })));
const sum = (k) => s.filter((x) => x.k === k).reduce((a, x) => a + x.a, 0);
function render() { const l = sum('in') - sum('out'); $('left').textContent = $$(l); $('left').className = l < 0 ? 'neg' : ''; $('sub').textContent = $$(sum('in')) + ' in · ' + $$(sum('out')) + ' planned';
  const row = ([x, i]) => '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b></div><button class="amt" data-e="' + i + '">' + $$(x.a) + '</button><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>';
  const all = s.map((x, i) => [x, i]); $('in').innerHTML = all.filter(([x]) => x.k === 'in').map(row).join(''); $('out').innerHTML = all.filter(([x]) => x.k === 'out').sort((a, b) => b[0].a - a[0].a).map(row).join(''); }
const click = (e) => { const d = e.target.dataset; if (d.e && s[d.e]) { const v = parseFloat(prompt(s[d.e].n + ', $ a month', s[d.e].a)); if (v >= 0) s[d.e].a = v; } if (d.x && confirm('Remove ' + s[d.x].n + '?')) s.splice(d.x, 1); keep('monthlybudget', s); render(); };
$('in').onclick = click; $('out').onclick = click;
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), a = +$('a').value; if (!n) return; s.push({ n, a, k: $('k').value }); $('n').value = $('a').value = ''; keep('monthlybudget', s); render(); };
render();`,
    });

  return list;
}
