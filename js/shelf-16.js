// Shelf, part sixteen: out and about.
import { records, checklist, ref, picker, timing, big, seg } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf16(doc) {
  const { list, A } = shelfOf(doc);

  A('dayhike', 'out', 'Day Hike Checklist', 'mountain', '#3f7d3a', 'Water, layers, map.',
    'What to bring on a day hike, based on the classic “ten essentials”.',
    'day hike checklist hiking ten essentials backpack trail water map gear',
    checklist({ key: 'dayhike', title: 'Day Hike Checklist', sub: 'Tell someone your route.', sections: [
      ['Essentials', ['Water, more than you think', 'Snacks', 'Map or downloaded route', 'Headlamp', 'First aid kit', 'Sun protection', 'Rain layer', 'Warm layer', 'Knife or multi-tool', 'Phone charged']],
      ['Nice to have', ['Trekking poles', 'Bug spray', 'Sit pad', 'Trash bag']]] }));

  A('skitrip', 'out', 'Ski Trip Checklist', 'mountain', '#2f6fe4', 'Goggles, gloves, lift pass.',
    'Everything for a ski or snowboard trip, from base layers to the lift pass.',
    'ski trip checklist snowboard packing gear goggles gloves lift pass winter',
    checklist({ key: 'skitrip', title: 'Ski Trip Checklist', sub: 'Layers, not bulk.', sections: [
      ['Wear', ['Base layers', 'Mid layer fleece', 'Ski jacket', 'Ski trousers', 'Ski socks (2 pairs)', 'Neck warmer']],
      ['Gear', ['Skis or board', 'Boots', 'Helmet', 'Goggles', 'Gloves', 'Poles']],
      ['Other', ['Lift pass', 'Sunscreen and lip balm', 'Hand warmers', 'Après clothes']]] }));

  A('flightcheck', 'out', 'Flight Day Checklist', 'plane', '#4338ca', 'ID, boarding pass, charger.',
    'What to check and carry on the day you fly.',
    'flight day checklist airport carry on boarding pass id travel packing plane',
    checklist({ key: 'flightcheck', title: 'Flight Day Checklist', sub: 'Before you leave for the airport.', sections: [
      ['Before', ['Check in online', 'Boarding pass on your phone', 'Check the gate and delays', 'Liquids in a clear bag']],
      ['Carry on', ['ID or passport', 'Phone, charger and power bank', 'Headphones', 'Medicines', 'Empty water bottle', 'Snacks', 'Jumper for the plane']]] }));

  A('flights', 'out', 'Flight Details', 'plane', '#0e7490', 'UA 482 leaves at 8:15.',
    'Your upcoming flights in one place: flight number, date, time and confirmation code.',
    'flight details itinerary confirmation number airline departure time booking',
    records({ key: 'flights', title: 'Flight Details', fields: [['n', 'Flight, e.g. UA 482 SFO→JFK'], ['d', 'Date', 'date'], ['t', 'Departs', 'time'], ['c', 'Confirmation']], sort: { k: 'd' }, pastFade: 'd', count: '# flights', empty: 'Add a flight.',
      seed: [{ n: 'UA 482 SFO → JFK', d: D(12), t: '08:15', c: 'K7QP2M' }, { n: 'UA 917 JFK → SFO', d: D(19), t: '17:40', c: 'K7QP2M' }] }));

  A('hotels', 'out', 'Hotel Stays', 'house', '#7c5a3a', 'Room 412, checkout 11.',
    'Hotels and rentals for a trip: dates, address, confirmation and check-in time.',
    'hotel stays booking reservation confirmation check in airbnb rental lodging trip',
    records({ key: 'hotels', title: 'Hotel Stays', fields: [['n', 'Hotel'], ['d', 'Check-in', 'date'], ['o', 'Check-out', 'date'], ['c', 'Confirmation or room']], sort: { k: 'd' }, pastFade: 'o', count: '# stays', empty: 'Add a stay.',
      seed: [{ n: 'The Harbor Inn', d: D(12), o: D(15), c: '#88213' }, { n: 'Cabin by the lake', d: D(15), o: D(19), c: 'Code 4512 on the door' }] }));

  A('rentalcar', 'out', 'Rental Car Checklist', 'car', '#d93f4c', 'Photos before you drive off.',
    'Picking up and returning a rental car without surprise charges.',
    'rental car checklist pick up return damage photos fuel insurance travel',
    checklist({ key: 'rentalcar', title: 'Rental Car Checklist', sub: 'Take photos at both ends.', sections: [
      ['Picking up', ['Photo every side and the wheels', 'Note any scratches on the form', 'Check the fuel level', 'Check the spare and jack', 'Know the toll rules', 'Find the lights and wipers']],
      ['Returning', ['Refuel to the same level', 'Remove your stuff', 'Photo the dash: fuel and miles', 'Get a receipt']]] }));

  A('parkingmeter', 'out', 'Parking Meter Timer', 'clock', '#ca8a04', 'Meter runs out at 3:40.',
    'Set how long you paid for, and it counts down, with a beep 10 minutes before the meter runs out. Keep the app open.',
    'parking meter timer reminder ticket expire paid parking countdown',
    {
      css: `${big}${seg}.big b{font-size:64px;font-variant-numeric:tabular-nums}`,
      body: `<h1>Parking Meter Timer</h1><div class="seg" id="seg"></div><div class="card big"><span class="mute" id="k">Pick how long you paid for</span><b id="t"></b><span class="mute" id="e"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>`,
      js: timing + `const O = [30, 60, 90, 120, 180];
let s = load('parkingmeter', { m: 60, end: 0, warned: false }), timer = null;
function show() { const left = s.end ? Math.max(0, (s.end - Date.now()) / 1000) : s.m * 60;
  if (s.end && left <= 600 && !s.warned) { s.warned = true; keep('parkingmeter', s); beep(); setTimeout(beep, 600); }
  if (s.end && left <= 0) { beep(); s.end = 0; keep('parkingmeter', s); clearInterval(timer); timer = null; $('k').textContent = 'Time’s up'; $('go').textContent = 'Start'; }
  $('t').textContent = mmss(left); $('e').textContent = s.end ? 'Runs out at ' + hm(s.end) : ''; if (s.end) $('k').textContent = left <= 600 ? 'Under 10 minutes left' : 'Meter running';
  $('go').textContent = s.end ? 'Stop' : 'Start';
  $('seg').innerHTML = O.map((x) => '<button data-m="' + x + '" class="' + (x === s.m ? 'on' : '') + '">' + (x < 60 ? x + 'm' : x / 60 + 'h') + '</button>').join(''); }
$('seg').onclick = (e) => { const m = +e.target.dataset.m; if (!m || s.end) return; s.m = m; keep('parkingmeter', s); show(); };
$('go').onclick = () => { if (s.end) { s.end = 0; clearInterval(timer); timer = null; } else { s.end = Date.now() + s.m * 60000; s.warned = false; timer = setInterval(show, 1000); } keep('parkingmeter', s); show(); };
if (s.end) timer = setInterval(show, 1000); show();`,
    });

  A('restaurantratings', 'out', 'Restaurant Ratings', 'utensils', '#c2417a', 'Get the tacos, skip the burrito.',
    'Restaurants you’ve been to, how good they were and what to order next time.',
    'restaurant ratings reviews places eaten what to order food notes stars',
    records({ key: 'restaurantratings', title: 'Restaurant Ratings', fields: [['n', 'Restaurant'], ['r', 'Rating', 'stars'], ['o', 'What to order']], sort: { k: 'r', desc: true }, count: '# restaurants', empty: 'Add a restaurant.',
      seed: [{ n: 'Taqueria El Sol', r: 5, o: 'Al pastor tacos' }, { n: 'Bella Italia', r: 4, o: 'Carbonara, skip the pizza' }, { n: 'Noodle House', r: 3, o: 'Dumplings only' }] }));

  A('concerts', 'out', 'Concerts', 'music', '#6550e8', 'Every show you’ve been to.',
    'A list of concerts and gigs you’ve seen, with the venue, date and how good it was.',
    'concerts gigs shows live music list seen venue date bands memories',
    records({ key: 'concerts', title: 'Concerts', fields: [['n', 'Artist'], ['v', 'Venue'], ['d', 'Date', 'date'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# shows', empty: 'Add a concert.',
      seed: [{ n: 'The National', v: 'The Greek Theatre', d: D(-60), r: 5 }, { n: 'Local jazz trio', v: 'Blue Room', d: D(-20), r: 4 }] }));

  A('gamesattended', 'out', 'Games Attended', 'trophy', '#d93f4c', '7 wins, 3 losses in person.',
    'Sports games you’ve been to: who played, the score and where you sat.',
    'games attended sports log baseball football basketball stadium tickets score',
    records({ key: 'gamesattended', title: 'Games Attended', fields: [['n', 'Game, e.g. Giants vs Dodgers'], ['d', 'Date', 'date'], ['s', 'Score'], ['note', 'Seats or note']], sort: { k: 'd', desc: true }, toggle: { k: 'win', on: 'We won', note: 'Win' }, count: '# games, % wins', empty: 'Add a game.',
      seed: [{ n: 'Giants vs Dodgers', d: D(-100), s: '5–3', note: 'Section 132', win: 1 }, { n: 'Warriors vs Lakers', d: D(-30), s: '101–108', note: 'Upper deck' }] }));

  A('nationalparks', 'out', 'National Parks', 'tent', '#3f7d3a', '14 of 63 visited.',
    'All 63 US national parks. Tick off each one you’ve visited.',
    'national parks list visited usa yellowstone yosemite checklist travel goal',
    checklist({ key: 'nationalparks', title: 'National Parks', sub: 'The 63 US national parks.', sections: [
      ['West', ['Channel Islands', 'Crater Lake', 'Death Valley', 'Joshua Tree', 'Kings Canyon', 'Lassen Volcanic', 'Mount Rainier', 'North Cascades', 'Olympic', 'Pinnacles', 'Redwood', 'Sequoia', 'Yosemite', 'Great Basin']],
      ['Southwest', ['Arches', 'Big Bend', 'Bryce Canyon', 'Canyonlands', 'Capitol Reef', 'Carlsbad Caverns', 'Grand Canyon', 'Guadalupe Mountains', 'Mesa Verde', 'Petrified Forest', 'Saguaro', 'White Sands', 'Zion', 'Black Canyon of the Gunnison', 'Great Sand Dunes']],
      ['Rockies and Plains', ['Badlands', 'Glacier', 'Grand Teton', 'Rocky Mountain', 'Theodore Roosevelt', 'Wind Cave', 'Yellowstone']],
      ['Midwest and East', ['Acadia', 'Cuyahoga Valley', 'Gateway Arch', 'Great Smoky Mountains', 'Hot Springs', 'Indiana Dunes', 'Isle Royale', 'Mammoth Cave', 'New River Gorge', 'Shenandoah', 'Voyageurs', 'Congaree']],
      ['Florida and islands', ['Biscayne', 'Dry Tortugas', 'Everglades', 'Virgin Islands', 'American Samoa', 'Haleakalā', 'Hawaiʻi Volcanoes']],
      ['Alaska', ['Denali', 'Gates of the Arctic', 'Glacier Bay', 'Katmai', 'Kenai Fjords', 'Kobuk Valley', 'Lake Clark', 'Wrangell–St. Elias']]] }));

  A('themepark', 'out', 'Theme Park Day', 'party-popper', '#ea7a24', 'Rides first, before the lines.',
    'What to bring and how to plan a day at a theme park.',
    'theme park day checklist amusement park rides tickets plan disney packing',
    checklist({ key: 'themepark', title: 'Theme Park Day', sub: 'Arrive before opening.', sections: [
      ['Before', ['Buy tickets online', 'Download the park app', 'Pick the top 3 rides', 'Check height limits']],
      ['Bring', ['Power bank', 'Sunscreen', 'Refillable water bottles', 'Snacks', 'Poncho', 'Comfy shoes', 'Small bag']],
      ['On the day', ['Biggest rides first', 'Take a photo of where you parked', 'Pick a meeting spot if separated']]] }));

  A('cruise', 'out', 'Cruise Packing', 'waves', '#0e7490', 'Passport, formal night, lanyard.',
    'What to pack for a cruise, including the bits people forget.',
    'cruise packing list ship vacation formal night passport checklist',
    checklist({ key: 'cruise', title: 'Cruise Packing', sub: 'Carry on what you need for day one.', sections: [
      ['Documents', ['Passport', 'Cruise documents and luggage tags', 'Travel insurance', 'Credit card']],
      ['Clothes', ['Swimwear', 'Formal night outfit', 'Light jacket for evenings', 'Comfy walking shoes', 'Cover-up']],
      ['Handy', ['Lanyard for your key card', 'Motion sickness tablets', 'Sunscreen', 'Power strip without surge protector', 'Day bag for shore trips']]] }));

  A('businesstrip', 'out', 'Business Trip', 'briefcase', '#23201b', 'Laptop, charger, receipts.',
    'A packing and to-do list for a work trip.',
    'business trip packing list work travel laptop meeting receipts expenses',
    checklist({ key: 'businesstrip', title: 'Business Trip', sub: 'Keep every receipt.', sections: [
      ['Work', ['Laptop and charger', 'Presentation saved offline', 'Notebook and pen', 'Business cards', 'Badge or ID']],
      ['Clothes', ['Meeting outfits', 'Comfortable travel outfit', 'Shoes', 'Steamer or wrinkle spray']],
      ['Admin', ['Out-of-office set', 'Expense receipts envelope', 'Hotel and car confirmation']]] }));

  A('picnic', 'out', 'Picnic Basket', 'sun', '#3f7d3a', 'Blanket, bottle opener, wipes.',
    'What to pack for a picnic so nothing important is left behind.',
    'picnic basket checklist park blanket food packing outdoor lunch',
    checklist({ key: 'picnic', title: 'Picnic Basket', sub: 'Check before you go.', sections: [
      ['Setup', ['Blanket', 'Cooler and ice packs', 'Trash bag']],
      ['Eating', ['Plates and cups', 'Napkins and wipes', 'Cutlery', 'Bottle opener', 'Cutting board and knife']],
      ['Comfort', ['Sunscreen', 'Bug spray', 'Ball or frisbee', 'Hats']]] }));

  A('tailgate', 'out', 'Tailgate Checklist', 'flag', '#d93f4c', 'Grill, chairs, team colours.',
    'Everything for a tailgate before the game.',
    'tailgate checklist football game grill chairs cooler parking party',
    checklist({ key: 'tailgate', title: 'Tailgate Checklist', sub: 'Get there early.', sections: [
      ['Gear', ['Portable grill and fuel', 'Folding chairs', 'Folding table', 'Canopy', 'Cooler and ice']],
      ['Food', ['Burgers and dogs', 'Buns and condiments', 'Chips and dips', 'Drinks', 'Water']],
      ['Other', ['Tickets and parking pass', 'Team gear', 'Trash bags', 'Speaker', 'Football to throw']]] }));

  A('fishing', 'out', 'Fishing Log', 'waves', '#0e7490', 'Two bass at the lake, on a worm.',
    'Log fishing trips: where, what you caught, what bait worked and the conditions.',
    'fishing log catch fish lake river bait spot record trip',
    records({ key: 'fishing', title: 'Fishing Log', fields: [['n', 'Catch, e.g. 2 largemouth bass'], ['w', 'Where'], ['d', 'Date', 'date'], ['b', 'Bait and conditions']], sort: { k: 'd', desc: true }, count: '# trips', empty: 'Log a trip.',
      seed: [{ n: '2 largemouth bass', w: 'Miller Lake, north cove', d: D(-6), b: 'Plastic worm, cloudy' }, { n: 'Nothing', w: 'River bend', d: D(-20), b: 'Spinner, too windy' }] }));

  A('birds', 'out', 'Bird Sightings', 'leaf', '#ca8a04', 'First cardinal of the year.',
    'Log the birds you spot, where and when, and build your own life list.',
    'bird sightings birding birdwatching life list species log nature',
    records({ key: 'birds', title: 'Bird Sightings', fields: [['n', 'Bird'], ['w', 'Where'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# sightings', empty: 'Log a bird.',
      seed: [{ n: 'Northern cardinal', w: 'Backyard feeder', d: D(-1) }, { n: 'Great blue heron', w: 'River trail', d: D(-9) }, { n: 'Red-tailed hawk', w: 'Highway', d: D(-15) }] }));

  A('evcharging', 'out', 'EV Charging Log', 'zap', '#3f7d3a', '42 kWh for $11.',
    'Log electric car charging sessions: where, how much energy and what it cost.',
    'ev charging log electric car kwh cost charger supercharger home public',
    records({ key: 'evcharging', title: 'EV Charging Log', fields: [['w', 'Where'], ['d', 'Date', 'date'], ['k', 'kWh', 'number', ' kWh'], ['c', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'c', total: { k: 'c', label: '# sessions, $ in all' }, empty: 'Log a charge.',
      seed: [{ w: 'Home', d: D(-2), k: 42, c: 6.7 }, { w: 'Supercharger, I-5', d: D(-9), k: 55, c: 22 }] }));

  A('dashlights', 'out', 'Dashboard Lights', 'gauge', '#ea7a24', 'What that orange light means.',
    'What common dashboard warning lights mean and how urgent they are. Your car’s manual has the final word.',
    'dashboard lights warning light meaning check engine car symbols oil tire pressure',
    ref({ title: 'Dashboard Lights', sub: 'Red: stop soon. Amber: get it checked.', note: 'Symbols vary by car. Check your owner’s manual.', sections: [
      ['Red: stop safely', [['Oil can', 'Low oil pressure. Stop and turn off the engine.'], ['Thermometer', 'Engine overheating. Stop and let it cool.'], ['Battery', 'Charging problem. Get to a garage.'], ['Brake (!)', 'Brake problem or handbrake on.']]],
      ['Amber: check soon', [['Engine outline', 'Check engine. Flashing means stop.'], ['Tire with (!)', 'Low tire pressure.'], ['ABS', 'Anti-lock brakes off; brakes still work.'], ['Fuel pump', 'Low fuel.'], ['Car with wavy lines', 'Traction control working or off.']]]] }));

  A('runroutes', 'out', 'Running Routes', 'map', '#2f6fe4', 'The 5K loop by the river.',
    'Your favourite running or walking routes, with distance and notes like hills or water fountains.',
    'running routes walking loops distance map 5k favourite paths hills',
    records({ key: 'runroutes', title: 'Running Routes', fields: [['n', 'Route'], ['mi', 'Distance', 'number', ' mi'], ['note', 'Notes']], sort: { k: 'mi' }, count: '# routes', empty: 'Add a route.',
      seed: [{ n: 'River loop', mi: 3.1, note: 'Flat, water fountain at halfway' }, { n: 'Park hills', mi: 4.5, note: 'Two big hills' }, { n: 'Long Sunday route', mi: 8, note: '' }] }));

  A('playgrounds', 'out', 'Playgrounds', 'smile', '#c2417a', 'The one with the big slide and toilets.',
    'Rate local playgrounds and parks for the kids, with notes on shade, toilets and age range.',
    'playgrounds parks kids rating toilets shade toddlers local places',
    records({ key: 'playgrounds', title: 'Playgrounds', fields: [['n', 'Playground'], ['r', 'Rating', 'stars'], ['note', 'Shade, toilets, ages']], sort: { k: 'r', desc: true }, count: '# playgrounds', empty: 'Add a playground.',
      seed: [{ n: 'Riverside Park', r: 5, note: 'Toilets, big slide, shade' }, { n: 'Oak St playground', r: 3, note: 'Good for toddlers, no shade' }] }));

  A('weekendplans', 'out', 'Weekend Plans', 'calendar', '#0f8a7e', 'Saturday: market. Sunday: hike.',
    'What’s planned for the weekend, by day, so everyone knows the plan.',
    'weekend plans saturday sunday schedule family activities plan',
    records({ key: 'weekendplans', title: 'Weekend Plans', fields: [['n', 'Plan'], ['d', 'Day, e.g. Saturday'], ['t', 'Time', 'time']], group: 'd', sort: { k: 't' }, toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Farmers market', d: 'Saturday', t: '09:00' }, { n: 'Leo’s soccer game', d: 'Saturday', t: '11:00' }, { n: 'Hike, then brunch', d: 'Sunday', t: '08:30' }] }));

  A('souvenirs', 'out', 'Souvenirs', 'shopping-bag', '#b45309', 'Something for everyone back home.',
    'Who to bring something back for, ideas and a budget. Tick them off as you buy.',
    'souvenirs gifts travel bring back presents trip list budget',
    records({ key: 'souvenirs', title: 'Souvenirs', fields: [['n', 'Who'], ['i', 'Idea'], ['a', 'Budget', 'money']], toggle: { k: 'got', on: 'Bought', note: 'Bought' }, right: 'a', total: { k: 'a', label: '# people, $ budget' }, empty: 'Add someone to bring something back for.',
      seed: [{ n: 'Mum', i: 'Local honey', a: 15 }, { n: 'Neighbour (fed the cat)', i: 'Chocolates', a: 10 }, { n: 'Kids', i: 'T-shirts', a: 30 }] }));

  A('tripjournal', 'out', 'Trip Journal', 'notebook-pen', '#6550e8', 'Day 3: the best gelato.',
    'A few lines a day while travelling: where you went and what you want to remember.',
    'trip journal travel diary vacation memories daily notes holiday',
    records({ key: 'tripjournal', title: 'Trip Journal', fields: [['d', 'Date', 'date'], ['w', 'Where'], ['n', 'What happened']], sort: { k: 'd', desc: true }, count: '# days written', empty: 'Write about today.',
      seed: [{ d: D(-1), w: 'Florence', n: 'Climbed the Duomo, best gelato of the trip at sunset.' }, { d: D(-2), w: 'Florence', n: 'Train from Rome. Got lost, found a great little bakery.' }] }));

  A('toiletries', 'out', 'Toiletry Bag', 'droplets', '#0e7490', 'Toothbrush, meds, contact case.',
    'A checklist for your wash bag so nothing gets left in the bathroom at home.',
    'toiletry bag wash bag checklist travel toiletries packing liquids',
    checklist({ key: 'toiletries', title: 'Toiletry Bag', sub: 'Liquids under 100 ml for carry-on.', sections: [
      ['Daily', ['Toothbrush and toothpaste', 'Deodorant', 'Hairbrush or comb', 'Skincare', 'Razor']],
      ['Shower', ['Shampoo and conditioner', 'Body wash']],
      ['Health', ['Medicines', 'Painkillers', 'Plasters', 'Contact lenses and case', 'Glasses']]] }));

  A('carkit', 'out', 'Car Emergency Kit', 'car', '#d93f4c', 'Jumper cables in the trunk?',
    'What to keep in the car in case of a breakdown or bad weather.',
    'car emergency kit breakdown jumper cables flashlight first aid winter trunk',
    checklist({ key: 'carkit', title: 'Car Emergency Kit', sub: 'Check it twice a year.', sections: [
      ['Breakdown', ['Jumper cables', 'Tire inflator or spare checked', 'Flashlight', 'Warning triangle', 'Phone charger']],
      ['Comfort', ['Blanket', 'Water', 'Snack bars', 'Rain poncho']],
      ['Winter', ['Ice scraper', 'Small shovel', 'Sand or kitty litter for grip', 'Gloves and hat']], ['Other', ['First aid kit', 'Paper map']]] }));

  A('bikecare', 'out', 'Bike Check', 'bike', '#3f7d3a', 'Tires, brakes, chain.',
    'A quick check before a ride and a monthly look-over for your bike.',
    'bike check maintenance bicycle tires brakes chain lube abc check safety',
    checklist({ key: 'bikecare', title: 'Bike Check', sub: 'Air, brakes, chain.', sections: [
      ['Before a ride', ['Tires pumped', 'Brakes grip', 'Quick releases closed', 'Lights charged', 'Helmet']],
      ['Monthly', ['Clean and lube the chain', 'Check tires for cuts', 'Check brake pads', 'Tighten bolts', 'Check gears shift smoothly']]] }));

  A('boatday', 'out', 'Boat Day', 'waves', '#2f6fe4', 'Life jackets for everyone.',
    'What to bring and check before a day on the water.',
    'boat day checklist boating lake life jackets kayak paddle board water safety',
    checklist({ key: 'boatday', title: 'Boat Day', sub: 'Check the weather first.', sections: [
      ['Safety', ['Life jacket for everyone', 'Whistle', 'Phone in a dry bag', 'Tell someone your plans']],
      ['Comfort', ['Sunscreen', 'Hats and sunglasses', 'Towels', 'Water and snacks', 'Cooler']],
      ['Boat', ['Fuel checked', 'Anchor and lines', 'Registration on board']]] }));

  A('festival', 'out', 'Festival Checklist', 'music', '#c2417a', 'Earplugs, power bank, poncho.',
    'What to pack for a music festival or a long day at an outdoor event.',
    'festival checklist music festival packing outdoor event camping tickets',
    checklist({ key: 'festival', title: 'Festival Checklist', sub: 'Pack light, pack smart.', sections: [
      ['Must have', ['Ticket or wristband', 'ID', 'Phone and power bank', 'Card and some cash']],
      ['Comfort', ['Earplugs', 'Sunscreen', 'Refillable water bottle', 'Rain poncho', 'Comfy shoes', 'Hand sanitizer']],
      ['If camping', ['Tent', 'Sleeping bag', 'Headlamp', 'Wet wipes']]] }));

  A('volunteer', 'out', 'Volunteer Hours', 'heart', '#0f8a7e', '38 hours this year.',
    'Log volunteer hours for school, work or just to see what you’ve given.',
    'volunteer hours log community service charity school requirement record',
    records({ key: 'volunteer', title: 'Volunteer Hours', fields: [['n', 'Where'], ['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h']], sort: { k: 'd', desc: true }, right: 'h', count: '# times volunteered', empty: 'Log some hours.',
      seed: [{ n: 'Food bank', d: D(-4), h: 3 }, { n: 'Park clean-up', d: D(-18), h: 2.5 }, { n: 'School book fair', d: D(-30), h: 4 }] }));

  A('theatershows', 'out', 'Shows Seen', 'film', '#4338ca', 'Hamilton, row J, worth it.',
    'Plays, musicals, comedy and dance you’ve seen, with where, when and how good.',
    'theatre theater shows plays musicals broadway comedy seen list',
    records({ key: 'theatershows', title: 'Shows Seen', fields: [['n', 'Show'], ['v', 'Venue'], ['d', 'Date', 'date'], ['r', 'Rating', 'stars']], sort: { k: 'd', desc: true }, count: '# shows', empty: 'Add a show.',
      seed: [{ n: 'Hamilton', v: 'Orpheum Theatre', d: D(-80), r: 5 }, { n: 'Stand-up night', v: 'The Laugh Club', d: D(-25), r: 3 }] }));

  A('coffeespots', 'out', 'Coffee Spots', 'coffee', '#7c5a3a', 'Good wifi, great flat white.',
    'Cafés you like, rated, with notes on coffee, seats and wifi for working.',
    'coffee spots cafes coffee shops wifi work remote rating favourite',
    records({ key: 'coffeespots', title: 'Coffee Spots', fields: [['n', 'Café'], ['r', 'Rating', 'stars'], ['note', 'Coffee, seats, wifi']], sort: { k: 'r', desc: true }, count: '# cafés', empty: 'Add a café.',
      seed: [{ n: 'Bluebird Coffee', r: 5, note: 'Flat white, good wifi, plugs' }, { n: 'Corner Bakery', r: 4, note: 'Great pastries, few seats' }] }));

  A('drivetimes', 'out', 'Drive Times', 'map-pin', '#ea7a24', 'Grandma’s: 2 h 15 without traffic.',
    'How long it takes to get to the places you go, and the best time to leave.',
    'drive times travel time distance places directions best time to leave traffic',
    records({ key: 'drivetimes', title: 'Drive Times', fields: [['n', 'Place'], ['m', 'Minutes', 'number', ' min'], ['note', 'Best time to leave']], sort: { k: 'm' }, right: 'm', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'School', m: 12, note: 'Before 7:45' }, { n: 'Airport', m: 45, note: 'Add 30 min at rush hour' }, { n: 'Grandma’s', m: 135, note: 'Leave before 8 on Saturdays' }] }));

  return list;
}
