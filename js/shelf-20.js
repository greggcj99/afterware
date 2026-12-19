// Shelf, part twenty: around the house (the home itself).
import { records, checklist, ref, picker } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf20(doc) {
  const { list, A } = shelfOf(doc);

  A('pestlog', 'home', 'Pest Control', 'house', '#7c5a3a', 'Ants by the back door, again.',
    'Note pest sightings and treatments, so you can see patterns and tell the exterminator what happened.',
    'pest control log ants mice bugs exterminator treatment sightings',
    records({ key: 'pestlog', title: 'Pest Control', fields: [['n', 'What and where'], ['d', 'Date', 'date'], ['t', 'What you did']], sort: { k: 'd', desc: true }, count: '# entries', empty: 'Log a sighting.',
      seed: [{ n: 'Ants by back door', d: D(-3), t: 'Bait traps' }, { n: 'Spider in garage', d: D(-20), t: '' }] }));

  A('hurricaneprep', 'home', 'Hurricane Prep', 'cloud-sun', '#0e7490', 'Water, batteries, gas in the car.',
    'What to do in the days before a hurricane or big storm, in order.',
    'hurricane prep storm preparation checklist evacuation water supplies tropical',
    checklist({ key: 'hurricaneprep', title: 'Hurricane Prep', sub: 'Start 3 days out.', sections: [
      ['Supplies', ['1 gallon water per person per day (7 days)', 'Non-perishable food', 'Batteries and flashlights', 'Medicines refilled', 'Cash', 'Phone power banks charged']],
      ['House', ['Bring in outdoor furniture', 'Cover or board windows', 'Fill the bathtub', 'Fridge to coldest setting']],
      ['Leave if told', ['Know your evacuation route', 'Fill the gas tank', 'Pack documents in a waterproof bag', 'Plan for pets']]] }));

  A('homesafety', 'home', 'Home Safety Check', 'lock', '#d93f4c', 'Twice a year, with the clocks.',
    'A safety check for the house: alarms, extinguishers, cords and locks. Do it when the clocks change.',
    'home safety check smoke alarm carbon monoxide fire extinguisher locks cords twice a year',
    checklist({ key: 'homesafety', title: 'Home Safety Check', sub: 'When the clocks change.', sections: [
      ['Alarms', ['Test smoke alarms', 'Test carbon monoxide alarm', 'Replace alarm batteries']],
      ['Fire', ['Check extinguisher gauge', 'Clean dryer lint duct', 'No cords under rugs']],
      ['Doors and windows', ['Locks work', 'Window latches work', 'Outside lights work']]] }));

  A('appliances', 'home', 'Appliance Ages', 'zap', '#4338ca', 'The water heater is 11 years old.',
    'When each appliance was bought and how long they usually last, so a replacement isn’t a surprise.',
    'appliance age lifespan water heater furnace fridge washer dryer replace when bought',
    records({ key: 'appliances', title: 'Appliance Ages', sub: 'Typical life: water heater 10 yrs, furnace 15–20, fridge 13, washer 10.', fields: [['n', 'Appliance'], ['d', 'Bought', 'date'], ['b', 'Brand']], sort: { k: 'd' }, count: '# appliances, oldest first', empty: 'Add an appliance.',
      seed: [{ n: 'Water heater', d: D(-4000), b: 'Rheem' }, { n: 'Fridge', d: D(-1800), b: 'LG' }, { n: 'Washer', d: D(-900), b: 'Whirlpool' }] }));

  A('smokealarms', 'home', 'Smoke Alarm Tests', 'bell', '#d93f4c', 'Hallway alarm due a test.',
    'Each smoke and CO alarm in the house, with the next test date and when it was installed. Most need replacing after 10 years.',
    'smoke alarm test carbon monoxide detector battery replace monthly house',
    records({ key: 'smokealarms', title: 'Smoke Alarm Tests', fields: [['n', 'Where'], ['d', 'Next test', 'date'], ['i', 'Installed (year)']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Tested', note: 'Tested' }, count: '# alarms', empty: 'Add an alarm.',
      seed: [{ n: 'Hallway', d: D(0), i: '2019' }, { n: 'Kitchen', d: D(0), i: '2019' }, { n: 'Basement CO', d: D(10), i: '2021' }] }));

  A('mattress', 'home', 'Mattress Rotation', 'bed', '#6550e8', 'Rotate it in 2 weeks.',
    'When you last rotated or flipped each mattress, and when it’s due again (every 3 to 6 months).',
    'mattress rotate flip schedule bed reminder months',
    records({ key: 'mattress', title: 'Mattress Rotation', fields: [['n', 'Bed'], ['d', 'Next rotate', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Rotated' }, count: '# beds', empty: 'Add a bed.',
      seed: [{ n: 'Our bed', d: D(14) }, { n: 'Guest bed', d: D(60) }] }));

  A('doorcodes', 'home', 'Door Codes', 'key', '#23201b', 'Garage code for the dog walker.',
    'Codes for the garage, lockbox, gate and alarm, kept on your phone. Don’t store bank PINs here.',
    'door codes garage code lockbox gate alarm keypad access',
    records({ key: 'doorcodes', title: 'Door Codes', fields: [['n', 'What'], ['c', 'Code'], ['w', 'Who else knows']], count: '# codes', empty: 'Add a code.',
      seed: [{ n: 'Garage keypad', c: '4821', w: 'Dog walker' }, { n: 'Side gate lock', c: '0915', w: '' }] }));

  A('smarthome', 'home', 'Smart Home Devices', 'lightbulb', '#2f6fe4', '14 devices, 3 apps.',
    'Every smart plug, bulb, camera and speaker, which room it’s in and which app runs it.',
    'smart home devices plugs bulbs cameras speakers app wifi list room',
    records({ key: 'smarthome', title: 'Smart Home Devices', fields: [['n', 'Device'], ['r', 'Room'], ['a', 'App']], group: 'r', count: '# devices', empty: 'Add a device.',
      seed: [{ n: 'Lamp plug', r: 'Living room', a: 'Kasa' }, { n: 'Speaker', r: 'Kitchen', a: 'Alexa' }, { n: 'Doorbell camera', r: 'Front door', a: 'Ring' }] }));

  A('whereiput', 'home', 'Where I Put It', 'map-pin', '#ea7a24', 'Passports: desk, top drawer.',
    'Where you put the things you never use but must find: passports, the spare charger, the holiday tablecloth.',
    'where i put it find things stored location hiding place passport',
    records({ key: 'whereiput', title: 'Where I Put It', fields: [['n', 'Thing'], ['w', 'Where it is']], sort: { k: 'n' }, count: '# things', empty: 'Add a thing.',
      seed: [{ n: 'Passports', w: 'Desk, top drawer' }, { n: 'Spare car key', w: 'Kitchen junk drawer' }, { n: 'Holiday tablecloth', w: 'Hall closet, top shelf' }] }));

  A('mending', 'home', 'Mending Pile', 'scissors', '#c2417a', 'Three buttons and a hem.',
    'Clothes that need a button, a hem or a patch. Tick them off as you fix them.',
    'mending repair clothes buttons hem patch sewing alterations',
    records({ key: 'mending', title: 'Mending Pile', fields: [['n', 'Item'], ['w', 'What it needs']], toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, count: '# items, % fixed', empty: 'Add something to mend.',
      seed: [{ n: 'Blue shirt', w: 'Button' }, { n: 'Work trousers', w: 'Hem' }, { n: 'Kid’s jeans', w: 'Knee patch' }] }));

  A('wardrobe', 'home', 'Wardrobe', 'shirt', '#6550e8', '12 tops, 6 bottoms.',
    'What clothes you own, by type, so you don’t buy a fourth grey sweater.',
    'wardrobe closet clothes inventory capsule what i own tops bottoms',
    records({ key: 'wardrobe', title: 'Wardrobe', fields: [['n', 'Item'], ['t', 'Type, e.g. Tops']], group: 't', count: '# pieces', empty: 'Add a piece of clothing.',
      seed: [{ n: 'Grey sweater', t: 'Tops' }, { n: 'White shirt', t: 'Tops' }, { n: 'Dark jeans', t: 'Bottoms' }, { n: 'Rain jacket', t: 'Coats' }] }));

  A('outfitpicker', 'home', 'Outfit Picker', 'shirt', '#c2417a', 'Navy dress and white sneakers.',
    'Your go-to outfits. Tap when you can’t decide what to wear.',
    'outfit picker what to wear clothes random choose',
    picker({ key: 'outfitpicker', title: 'Outfit Picker', sub: 'Your go-to outfits.', button: 'What should I wear?', placeholder: 'Add an outfit', items: ['Jeans and the striped tee', 'Navy dress and sneakers', 'Grey sweater and black jeans', 'Chinos and the white shirt', 'Joggers and hoodie'] }));

  A('laundrysort', 'home', 'Laundry Sorting', 'shirt', '#0e7490', 'Towels on their own.',
    'How to sort laundry into loads, and which wash setting each load needs.',
    'laundry sorting loads colours whites darks towels delicates wash settings',
    ref({ title: 'Laundry Sorting', sub: 'Load · setting.', sections: [
      ['Loads', [['Whites', 'Warm or hot · normal'], ['Darks and jeans', 'Cold · inside out'], ['Colours', 'Cold · normal'], ['Towels', 'Warm · on their own, no softener'], ['Sheets', 'Warm · normal'], ['Delicates', 'Cold · gentle, in a mesh bag'], ['Workout clothes', 'Cold · no softener']]]] }));

  A('closetswap', 'home', 'Closet Swap', 'repeat', '#ca8a04', 'Sweaters out, shorts in.',
    'Swap summer and winter clothes twice a year, and clear out what nobody wore.',
    'closet swap seasonal clothes winter summer storage rotate',
    checklist({ key: 'closetswap', title: 'Closet Swap', sub: 'Spring and fall.', sections: [
      ['Out', ['Wash everything going into storage', 'Donate what nobody wore', 'Vacuum-bag bulky things']],
      ['In', ['Try on the kids’ clothes', 'Shoes still fit?', 'List what to buy']]] }));

  A('sheetsizes', 'home', 'Mattress Sizes', 'bed', '#4338ca', 'Queen: 60 × 80 inches.',
    'Standard mattress sizes, so you buy sheets that fit.',
    'mattress sizes bed dimensions twin full queen king sheets inches',
    ref({ title: 'Mattress Sizes', sub: 'US sizes, width × length.', sections: [
      ['Sizes', [['Crib', '28 × 52 in'], ['Twin', '38 × 75 in'], ['Twin XL', '38 × 80 in'], ['Full', '54 × 75 in'], ['Queen', '60 × 80 in'], ['King', '76 × 80 in'], ['California king', '72 × 84 in']]],
      ['Sheets', [['Deep pockets', 'For mattresses over 14 in thick']]]] }));

  A('toolbox', 'home', 'Tool Box', 'wrench', '#23201b', 'No level. Borrow one.',
    'The basic tools every home should have. Check off what you own.',
    'tool box basic tools home essentials hammer screwdriver drill level',
    checklist({ key: 'toolbox', title: 'Tool Box', sub: 'Checked means you have it.', sections: [
      ['Hand tools', ['Hammer', 'Screwdrivers (flat and Phillips)', 'Tape measure', 'Level', 'Pliers', 'Adjustable wrench', 'Utility knife', 'Allen keys']],
      ['Power and other', ['Cordless drill', 'Drill bits', 'Stud finder', 'Flashlight', 'Plunger', 'Duct tape']]] }));

  A('hardwarerun', 'home', 'Hardware Store List', 'hammer', '#ea7a24', '2 hinges and a furnace filter.',
    'What to pick up at the hardware store, with sizes, so you get the right one.',
    'hardware store list shopping parts sizes screws hinges home depot lowes',
    records({ key: 'hardwarerun', title: 'Hardware Store List', fields: [['n', 'Item'], ['s', 'Size or model']], toggle: { k: 'done', on: 'Got it', note: 'Got it' }, count: '# items, % got', empty: 'Add an item.',
      seed: [{ n: 'Door hinges ×2', s: '3½ in, satin nickel' }, { n: 'Furnace filter', s: '16×25×1' }, { n: 'Wood glue', s: '' }] }));

  A('hanging', 'home', 'Hanging Things', 'hammer', '#7c5a3a', 'Over 20 lb? Find a stud.',
    'What to use to hang things on drywall, plaster and brick, by weight.',
    'hanging pictures wall anchors drywall stud weight shelf mirror screws',
    ref({ title: 'Hanging Things', sub: 'On drywall, by weight.', note: 'Heavy mirrors, TVs and shelves: screw into studs.', sections: [
      ['Drywall', [['Under 5 lb', 'Nail or adhesive strip'], ['5–20 lb', 'Picture hook or plastic anchor'], ['20–50 lb', 'Self-drilling or toggle anchor'], ['Over 50 lb', 'Screw into a stud']]],
      ['Other walls', [['Plaster', 'Drill a pilot hole, use anchors'], ['Brick', 'Masonry bit and wall plugs']]]] }));

  A('picturehang', 'home', 'Picture Height', 'image', '#c2417a', 'Nail at 64¼ inches.',
    'Where to put the nail so a picture’s centre hangs at eye level (57 inches).',
    'picture hanging height nail eye level 57 inches frame wire',
    calc('picturehang', 'Picture Height', 'Gallery rule: centre at 57 inches.',
      f('h', 'Frame height (in)', 24) + f('w', 'Wire or hook drop from top (in)', 4) + f('c', 'Centre height (in)', 57, undefined, true),
      M('n', 'Nail from the floor'),
      `function go() { put('n', num(v('c') + v('h') / 2 - v('w'), 2) + ' in'); }`));

  A('curtains', 'home', 'Curtain Size', 'ruler', '#0e7490', 'Rod 88 in, panels 96 in.',
    'Curtain rod length and panel size for a window, hung high and wide so the window looks bigger.',
    'curtain size rod length panel width window measure drapes how long',
    calc('curtains', 'Curtain Size', '',
      f('w', 'Window width (in)', 60) + f('h', 'Window height (in)', 60) + f('a', 'Space above window (in)', 12) + f('fl', 'Fullness', '', o([['2', '2× (full)'], ['1.5', '1.5× (light)'], ['2.5', '2.5× (very full)']])),
      R('rod', 'Rod length') + R('pw', 'Total panel width') + M('len', 'Panel length'),
      `function go() { const rod = v('w') + 16; put('rod', rod + ' in'); put('pw', num(rod * +$('fl').value, 0) + ' in'); const L = v('h') + Math.min(v('a'), 8) + 6 + 4; const std = [63, 84, 95, 96, 108, 120].find((x) => x >= L) || L; put('len', std + ' in (to the floor)'); }`));

  A('rugsize', 'home', 'Rug Size Guide', 'layout-grid', '#b45309', 'Living room: 8 × 10 ft.',
    'What size rug fits each room and table, so it doesn’t look like a postage stamp.',
    'rug size guide living room dining bedroom 8x10 5x8 how big',
    ref({ title: 'Rug Size Guide', sub: 'Feet.', sections: [
      ['Living room', [['Small room', '5 × 8 · front sofa legs on'], ['Most rooms', '8 × 10 · front legs of all seats on'], ['Large room', '9 × 12']]],
      ['Dining', [['Rule', 'Table plus 24 in on every side'], ['Table for 4', '6 × 9 or 8 ft round'], ['Table for 6', '8 × 10']]],
      ['Bedroom', [['Queen bed', '8 × 10'], ['King bed', '9 × 12'], ['Either side', '2 × 4 runners']]]] }));

  A('tvdistance', 'home', 'TV Size and Distance', 'tv', '#2f6fe4', '65 inch: sit 8 feet back.',
    'The best TV size for how far away you sit, or how far to sit from your TV.',
    'tv size viewing distance how big tv couch feet inches 4k screen',
    calc('tvdistance', 'TV Size and Distance', 'For 4K, about 1.2× the screen size.',
      f('d', 'Couch to TV (ft)', 8, undefined, true),
      R('min', 'Smallest that feels right') + M('tv', 'TV size'),
      `function go() { const ins = v('d') * 12; put('tv', num(ins / 1.5, 0) + ' in'); put('min', num(ins / 2.5, 0) + ' in'); }`));

  A('willitfit', 'home', 'Will It Fit?', 'ruler', '#ea7a24', 'The sofa fits on its side.',
    'Check whether a sofa, fridge or bed will fit through a door: flat, on its side or tilted.',
    'will it fit door sofa couch furniture fridge measure doorway width moving',
    calc('willitfit', 'Will It Fit?', 'Measure the door at its narrowest.',
      f('dw', 'Door width (in)', 32) + f('dh', 'Door height (in)', 80) + f('w', 'Item depth (in)', 36) + f('h', 'Item height (in)', 34),
      R('a', 'Upright') + R('b', 'On its side') + M('r', 'Answer'),
      `function go() { const up = v('w') < v('dw') && v('h') < v('dh'), side = v('h') < v('dw') && v('w') < v('dh'); const diag = Math.sqrt(v('dw') * v('dw') + v('dh') * v('dh'));
  put('a', up ? 'Fits' : 'No'); put('b', side ? 'Fits' : 'No'); put('r', up || side ? 'It fits' : Math.min(v('w'), v('h')) < v('dw') ? 'Maybe, if tilted' : 'Won’t fit'); }`));

  A('paintfinish', 'home', 'Paint Finishes', 'palette', '#6550e8', 'Bathrooms: satin or semi-gloss.',
    'Which paint finish to use in each room: flat, eggshell, satin, semi-gloss or gloss.',
    'paint finish sheen flat matte eggshell satin semi gloss which room',
    ref({ title: 'Paint Finishes', sub: 'Shinier is easier to clean, but shows flaws.', sections: [
      ['Finishes', [['Flat / matte', 'Ceilings, low-traffic rooms'], ['Eggshell', 'Living rooms, bedrooms'], ['Satin', 'Kitchens, kids’ rooms, hallways'], ['Semi-gloss', 'Bathrooms, trim, doors'], ['Gloss', 'Cabinets, railings']]]] }));

  A('addresschange', 'home', 'Address Change', 'mail', '#2f6fe4', 'Bank done, DMV next.',
    'Everyone to tell when you move: post office, bank, DMV, work, subscriptions.',
    'address change moving update post office dmv bank list who to tell',
    checklist({ key: 'addresschange', title: 'Address Change', sub: 'Who to tell when you move.', sections: [
      ['First', ['Post office forwarding', 'Driver’s licence / DMV', 'Voter registration', 'Employer and payroll']],
      ['Money', ['Bank', 'Credit cards', 'Insurance', 'Tax office']],
      ['Everything else', ['Doctor and dentist', 'Subscriptions', 'Online shops', 'Schools', 'Friends and family']]] }));

  A('househunt', 'home', 'House Hunting', 'house', '#3f7d3a', '12 Oak St: great kitchen, tiny yard.',
    'Homes you’ve seen, with the price, your rating and what you liked, so they don’t blur together.',
    'house hunting homes viewed open house notes rating price compare buying',
    records({ key: 'househunt', title: 'House Hunting', fields: [['n', 'Address'], ['p', 'Price', 'money'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Notes']], sort: { k: 'r', desc: true }, right: 'p', count: '# homes seen', empty: 'Add a home.',
      seed: [{ n: '12 Oak St', p: 425000, r: 4, note: 'Great kitchen, tiny yard' }, { n: '88 Elm Ave', p: 399000, r: 3, note: 'Busy road' }] }));

  A('aptviewing', 'home', 'Apartment Viewing', 'key', '#0e7490', 'Check the water pressure.',
    'What to check and ask when you view an apartment.',
    'apartment viewing checklist rental tour questions landlord what to check',
    checklist({ key: 'aptviewing', title: 'Apartment Viewing', sub: 'Use it for each place.', sections: [
      ['Check', ['Water pressure and hot water', 'Phone signal', 'Outlets in each room', 'Windows open and lock', 'Signs of mould or pests', 'Noise from neighbours or street']],
      ['Ask', ['What utilities are included?', 'Pets allowed?', 'Parking?', 'Laundry?', 'Lease length and deposit?']]] }));

  A('lease', 'home', 'Lease Details', 'file-text', '#7c5a3a', 'Lease ends in 4 months.',
    'The key facts of your lease: rent, deposit, end date, notice period and landlord contact.',
    'lease details rental agreement rent deposit end date notice landlord',
    records({ key: 'lease', title: 'Lease Details', fields: [['n', 'What'], ['v', 'Detail']], count: '# details', empty: 'Add a detail.',
      seed: [{ n: 'Monthly rent', v: '$1,650, due the 1st' }, { n: 'Lease ends', v: 'June 30' }, { n: 'Notice to leave', v: '60 days' }, { n: 'Deposit', v: '$1,650' }, { n: 'Landlord', v: 'Pat, 555-0142' }] }));

  A('landlord', 'home', 'Repair Requests', 'wrench', '#d93f4c', 'Leaky tap, asked 9 days ago.',
    'Repairs you’ve asked the landlord for, and when, so you can follow up.',
    'landlord repair requests maintenance rental apartment follow up tenant',
    records({ key: 'landlordreq', title: 'Repair Requests', fields: [['n', 'Problem'], ['d', 'Asked on', 'date']], sort: { k: 'd' }, toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, count: '# requests, % fixed', empty: 'Add a request.',
      seed: [{ n: 'Leaky kitchen tap', d: D(-9) }, { n: 'Bedroom window sticks', d: D(-21) }] }));

  A('energysave', 'home', 'Energy Saving', 'zap', '#3f7d3a', 'Lower the water heater to 120°F.',
    'Easy ways to lower your energy bill. Tick them off as you do them.',
    'energy saving tips lower electric bill heating cooling home efficiency',
    checklist({ key: 'energysave', title: 'Energy Saving', sub: 'Each one saves a little.', sections: [
      ['Free', ['Water heater to 120°F', 'Wash clothes in cold', 'Thermostat 2° lower in winter', 'Unplug unused chargers', 'Close blinds on hot days']],
      ['Cheap', ['LED bulbs everywhere', 'Weatherstrip doors', 'Smart power strip for the TV', 'Low-flow shower head']]] }));

  A('quicktidy', 'home', 'Quick Tidy', 'sparkles', '#0f8a7e', 'Clear the coffee table.',
    'Ten-minute tidy jobs. Tap for one when you have a spare moment.',
    'quick tidy 10 minute cleaning jobs random small chores declutter',
    picker({ key: 'quicktidy', title: 'Quick Tidy', sub: 'Ten minutes or less.', button: 'Give me a job', placeholder: 'Add a job', items: ['Clear the coffee table', 'Wipe the bathroom sink', 'Empty the dishwasher', 'Sort the mail', 'Put shoes away', 'Wipe the microwave', 'Clear the kitchen counter', 'Take out recycling', 'Fold one load', 'Make the beds'] }));

  A('storageunit', 'home', 'Storage Unit', 'package', '#23201b', 'Christmas boxes: back left.',
    'What’s in the storage unit or attic, and where, so you don’t open every box.',
    'storage unit attic basement boxes what is where inventory',
    records({ key: 'storageunit', title: 'Storage Unit', fields: [['n', 'What'], ['w', 'Where, e.g. Back left']], group: 'w', count: '# things stored', empty: 'Add something.',
      seed: [{ n: 'Christmas decorations', w: 'Back left' }, { n: 'Camping gear', w: 'Front right' }, { n: 'Baby clothes', w: 'Back left' }] }));

  A('cleaningsafety', 'home', 'Cleaning Safety', 'lock', '#d93f4c', 'Never mix bleach and ammonia.',
    'Cleaning products you must never mix, and how to stay safe while cleaning.',
    'cleaning safety never mix bleach ammonia vinegar chemicals toxic fumes',
    ref({ title: 'Cleaning Safety', sub: 'Never mix these.', note: 'If you feel ill from fumes, get fresh air and call Poison Control (US: 1-800-222-1222).', sections: [
      ['Never mix', [['Bleach + ammonia', 'Toxic gas'], ['Bleach + vinegar', 'Chlorine gas'], ['Bleach + rubbing alcohol', 'Toxic fumes'], ['Different drain cleaners', 'Can explode']]],
      ['Always', [['Open a window', 'Air it out'], ['Wear gloves', 'For strong cleaners'], ['Store up high', 'Away from kids and pets']]]] }));

  A('naturalcleaners', 'home', 'Natural Cleaners', 'leaf', '#3f7d3a', 'Vinegar and water for windows.',
    'Cheap home cleaners from vinegar, baking soda and lemon.',
    'natural cleaners vinegar baking soda lemon homemade cleaning recipes cheap',
    ref({ title: 'Natural Cleaners', sub: 'Cheap and simple.', note: 'Don’t use vinegar on stone counters.', sections: [
      ['Mixes', [['Glass', '1 part vinegar, 1 part water'], ['All-purpose', 'Vinegar, water, a drop of dish soap'], ['Scrub', 'Baking soda paste'], ['Drains', '½ cup baking soda, 1 cup vinegar, then hot water'], ['Microwave', 'Bowl of water and lemon, 3 minutes'], ['Cutting boards', 'Coarse salt and half a lemon']]]] }));

  A('smellfixes', 'home', 'Smell Fixes', 'sparkles', '#c2417a', 'Baking soda in the fridge.',
    'How to get rid of common smells around the house.',
    'smell fixes odor removal fridge smell carpet shoes garbage disposal',
    ref({ title: 'Smell Fixes', sub: 'Find the source first.', sections: [
      ['Fixes', [['Fridge', 'Open box of baking soda'], ['Garbage disposal', 'Ice cubes and lemon peel'], ['Carpet', 'Sprinkle baking soda, wait, vacuum'], ['Shoes', 'Baking soda overnight'], ['Washing machine', 'Hot cycle with vinegar, leave door open'], ['Trash can', 'Wash, dry, baking soda in the bottom']]]] }));

  return list;
}
