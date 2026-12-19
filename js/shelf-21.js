// Shelf, part twenty-one: out and about (driving and travel).
import { records, checklist, numlog, ref } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf21(doc) {
  const { list, A } = shelfOf(doc);

  A('tirepressure', 'out', 'Tire Pressure', 'gauge', '#23201b', '34 psi, all four.',
    'Log your tire pressure checks. The right number is on the sticker inside the driver’s door.',
    'tire pressure log psi check car tyres inflate',
    numlog({ key: 'tirepressure', title: 'Tire Pressure', placeholder: 'psi', unit: 'psi', latest: 'Last check', note: 'Which tire', days: 60, seed: [[45, 33, 'All'], [20, 31, 'Front left low'], [2, 34, 'All']] }));

  A('tolls', 'out', 'Tolls', 'receipt', '#ca8a04', '$46 in tolls this month.',
    'Tolls you paid, so you can check the bill or claim them for work.',
    'tolls log toll road bridge ezpass charges work claim',
    records({ key: 'tolls', title: 'Tolls', fields: [['n', 'Road or bridge'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# tolls, $ in all' }, empty: 'Add a toll.',
      seed: [{ n: 'Bridge', d: D(-2), a: 6.5 }, { n: 'Turnpike', d: D(-9), a: 12.25 }] }));

  A('commutecost', 'out', 'Commute Cost', 'car', '#2f6fe4', 'Driving to work: $214 a month.',
    'What your commute costs a month and a year: gas, parking and tolls.',
    'commute cost driving to work gas parking tolls monthly yearly calculator',
    calc('commutecost', 'Commute Cost', '',
      f('mi', 'Miles each way', 15) + f('mpg', 'Car mpg', 28) + f('gp', 'Gas price ($/gal)', 3.4) + f('pk', 'Parking and tolls a day ($)', 4) + f('d', 'Days a month', 20, undefined, true),
      R('day', 'Each day') + R('yr', 'A year') + M('mo', 'A month'),
      `function go() { const day = (v('mi') * 2 / Math.max(1, v('mpg'))) * v('gp') + v('pk'); put('day', $$(day)); put('mo', $$(day * v('d'))); put('yr', $$(day * v('d') * 12)); }`));

  A('rides', 'out', 'Taxi and Rideshare', 'car', '#23201b', '$38 on rides this week.',
    'Rides you took, where to and what they cost, for budgets and work claims.',
    'taxi rideshare uber lyft rides cost log expense',
    records({ key: 'rides', title: 'Taxi and Rideshare', fields: [['n', 'From → to'], ['d', 'Date', 'date'], ['a', 'Cost', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# rides, $ in all' }, empty: 'Add a ride.',
      seed: [{ n: 'Home → airport', d: D(-3), a: 38 }, { n: 'Restaurant → home', d: D(-10), a: 14.5 }] }));

  A('accident', 'out', 'Car Accident Steps', 'car', '#d93f4c', 'Stay calm. Photos first.',
    'What to do after a car accident, step by step, so you don’t forget anything while shaken up.',
    'car accident steps what to do crash insurance photos police exchange information',
    checklist({ key: 'accident', title: 'Car Accident Steps', sub: 'If anyone is hurt, call 911 first.', sections: [
      ['Right away', ['Check everyone is OK', 'Hazard lights on, move out of traffic if safe', 'Call police if needed']],
      ['Swap and record', ['Other driver’s name and phone', 'Their insurance and policy number', 'Their plate and car', 'Photos of both cars and the scene', 'Witness names and numbers']],
      ['After', ['Call your insurer', 'Don’t admit fault', 'Get a copy of the police report']]] }));

  A('flattire', 'out', 'Changing a Tire', 'wrench', '#23201b', 'Loosen the nuts before jacking.',
    'How to change a flat tire, step by step.',
    'flat tire change spare jack lug nuts how to steps car',
    ref({ title: 'Changing a Tire', sub: 'Step by step.', note: 'Spare “donut” tires: max 50 mph, about 70 miles.', sections: [
      ['Steps', [['1', 'Park on flat ground, hazards on, handbrake on'], ['2', 'Loosen the lug nuts half a turn'], ['3', 'Jack the car up at the jack point'], ['4', 'Take off the nuts and the tire'], ['5', 'Put the spare on, nuts finger-tight'], ['6', 'Lower the car, then tighten in a star pattern'], ['7', 'Check the spare’s pressure soon']]]] }));

  A('jumpstart', 'out', 'Jump-Starting a Car', 'zap', '#ca8a04', 'Red to dead, red to good.',
    'The order to connect jumper cables, so nobody gets a shock.',
    'jump start car battery dead jumper cables order red black',
    ref({ title: 'Jump-Starting a Car', sub: 'In this order.', sections: [
      ['Connect', [['1', 'Red to the dead battery +'], ['2', 'Red to the good battery +'], ['3', 'Black to the good battery −'], ['4', 'Black to bare metal on the dead car']]],
      ['Then', [['5', 'Start the good car, wait 2 minutes'], ['6', 'Start the dead car'], ['7', 'Remove cables in reverse order'], ['8', 'Drive 20 minutes to charge']]]] }));

  A('roadsnacks', 'out', 'Road Trip Snacks', 'shopping-bag', '#ea7a24', 'Pretzels, grapes, gum.',
    'Snacks and drinks to pack for a long drive. Check them off as you pack.',
    'road trip snacks car food drive pack list',
    checklist({ key: 'roadsnacks', title: 'Road Trip Snacks', sub: 'Less mess, less sugar.', sections: [
      ['Snacks', ['Pretzels', 'Grapes', 'Cheese sticks', 'Granola bars', 'Crackers', 'Apple slices', 'Trail mix']],
      ['Drinks and extras', ['Water bottles', 'Gum or mints', 'Napkins and wipes', 'Trash bag']]] }));

  A('learnerhours', 'out', 'Learner Driving Hours', 'car', '#3f7d3a', '32 of 50 hours done.',
    'Log practice driving for a learner’s permit, with day and night hours.',
    'learner driver practice hours permit log teen driving night hours',
    records({ key: 'learnerhours', title: 'Learner Driving Hours', fields: [['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h'], ['note', 'Night, highway, rain…']], sort: { k: 'd', desc: true }, right: 'h', total: { k: 'h', label: '# drives, $ hours' }, empty: 'Log a drive.',
      seed: [{ d: D(-1), h: 1, note: 'Highway' }, { d: D(-4), h: 1.5, note: 'Night' }, { d: D(-7), h: 0.5, note: 'Parking lot' }] }));

  A('carshopping', 'out', 'Car Shopping', 'car', '#2f6fe4', 'The blue CR-V drove nicely.',
    'Cars you looked at or test drove: price, mileage and what you thought.',
    'car shopping test drive compare used new price mileage notes',
    records({ key: 'carshopping', title: 'Car Shopping', fields: [['n', 'Car'], ['p', 'Price', 'money'], ['mi', 'Miles', 'number', ' mi'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'p', count: '# cars looked at', empty: 'Add a car.',
      seed: [{ n: '2021 Honda CR-V', p: 24500, mi: 38000, r: 4 }, { n: '2020 Toyota RAV4', p: 25900, mi: 45000, r: 4 }] }));

  A('usedcar', 'out', 'Used Car Checklist', 'car', '#7c5a3a', 'Ask for the service records.',
    'What to check and ask before you buy a used car.',
    'used car buying checklist inspect test drive questions history',
    checklist({ key: 'usedcar', title: 'Used Car Checklist', sub: 'Bring a friend and a flashlight.', sections: [
      ['Look', ['Rust underneath', 'Tire wear is even', 'Fluids under the car', 'All lights work', 'Panels line up (no repaint)']],
      ['Drive', ['Starts cold', 'Brakes straight', 'No warning lights', 'AC and heat work', 'No odd noises']],
      ['Paperwork', ['History report', 'Service records', 'Title in seller’s name', 'Mechanic inspection']]] }));

  A('carrenewals', 'out', 'Car Renewals', 'calendar', '#d93f4c', 'Registration due in 3 weeks.',
    'Registration, inspection, insurance and licence renewal dates for each car and driver.',
    'car registration renewal inspection insurance drivers licence due dates',
    records({ key: 'carrenewals', title: 'Car Renewals', fields: [['n', 'What'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Renewed' }, count: '# renewals', empty: 'Add a renewal.',
      seed: [{ n: 'Registration', d: D(21) }, { n: 'Inspection', d: D(80) }, { n: 'Insurance', d: D(140) }, { n: 'Driver’s licence', d: D(600) }] }));

  A('carryon', 'out', 'Carry-On Rules', 'package', '#0e7490', 'Liquids: 3.4 oz, one bag.',
    'What you can and can’t take in your carry-on bag through US airport security.',
    'carry on rules tsa liquids 3-1-1 airport security what can i bring plane',
    ref({ title: 'Carry-On Rules', sub: 'US airport security. Check your airline too.', note: 'Rules change. Check the TSA site before you fly.', sections: [
      ['Liquids', [['3-1-1', '3.4 oz (100 ml) bottles, in 1 quart bag, 1 bag each'], ['Allowed bigger', 'Baby formula, medicine (tell the officer)'], ['Empty water bottle', 'Fine, fill it after security']]],
      ['Carry-on only', [['Spare batteries and power banks', 'Never in checked bags'], ['E-cigarettes', 'Carry-on only']]],
      ['Checked only', [['Knives', 'Any size'], ['Tools over 7 in', 'Checked']]]] }));

  A('jetlag', 'out', 'Jet Lag Plan', 'moon', '#4338ca', 'Go to bed an hour earlier each night.',
    'Shift your bedtime gradually before a trip so jet lag is milder.',
    'jet lag plan time zone travel sleep shift bedtime adjust',
    calc('jetlag', 'Jet Lag Plan', 'About one hour a day.',
      f('z', 'Time difference (hours)', 6) + f('dir', 'Flying', '', o([['e', 'East'], ['w', 'West']])) + f('b', 'Usual bedtime (24 h)', 22, undefined, true),
      R('tip', 'Each night before') + M('d', 'Days to adjust'),
      `function go() { const z = Math.abs(v('z')), e = $('dir').value === 'e'; put('d', Math.ceil(z / (e ? 1 : 1.5)) + ' days'); put('tip', e ? 'Bed an hour earlier, morning light' : 'Bed an hour later, evening light'); }`));

  A('vacationdays', 'out', 'Vacation Days', 'sun', '#ea7a24', '9 days left this year.',
    'Track the days off you’ve used and booked, and how many are left.',
    'vacation days pto time off leave left used booked holiday allowance',
    records({ key: 'vacationdays', title: 'Vacation Days', fields: [['n', 'What for'], ['d', 'Starts', 'date'], ['k', 'Days', 'number']], sort: { k: 'd' }, right: 'k', total: { k: 'k', label: '# breaks, $ days taken' }, pastFade: 'd', empty: 'Add some time off.',
      seed: [{ n: 'Beach week', d: D(-120), k: 5 }, { n: 'Long weekend', d: D(-40), k: 2 }, { n: 'Holidays', d: D(10), k: 4 }] }));

  A('hotelcheck', 'out', 'Hotel Room Check', 'key', '#6550e8', 'Check the mattress seams.',
    'Quick checks when you get to a hotel room.',
    'hotel room check bed bugs safe fire exit arrival travel',
    checklist({ key: 'hotelcheck', title: 'Hotel Room Check', sub: 'When you walk in.', sections: [
      ['Check', ['Bed bugs: mattress seams', 'Door locks and chain', 'Fire exit route', 'Safe works', 'AC and hot water', 'Wi-Fi password']],
      ['Before you leave', ['Under the bed', 'Phone charger', 'The safe', 'Bathroom hooks']]] }));

  A('plugs', 'out', 'Plug Adapters', 'zap', '#ca8a04', 'UK: type G, 230 V.',
    'Which plug type and voltage each country uses, so you pack the right adapter.',
    'plug adapter travel outlet type voltage country europe uk power',
    ref({ title: 'Plug Adapters', sub: 'Plug type · voltage.', note: 'Most phone and laptop chargers work on any voltage. Hair dryers often don’t.', sections: [
      ['Americas', [['USA, Canada, Mexico', 'A/B · 120 V'], ['Brazil', 'N · 127/220 V']]],
      ['Europe', [['UK, Ireland', 'G · 230 V'], ['Most of Europe', 'C/F · 230 V'], ['Italy', 'C/F/L · 230 V'], ['Switzerland', 'C/J · 230 V']]],
      ['Elsewhere', [['Japan', 'A/B · 100 V'], ['China', 'A/C/I · 220 V'], ['India', 'C/D/M · 230 V'], ['Australia, NZ', 'I · 230 V'], ['South Africa', 'M/N · 230 V']]]] }));

  A('drivingabroad', 'out', 'Driving Abroad', 'map', '#3f7d3a', 'UK and Japan drive on the left.',
    'Which side of the road countries drive on, and what to bring to drive abroad.',
    'driving abroad left side road international driving permit rental countries',
    ref({ title: 'Driving Abroad', sub: 'Check local rules too.', sections: [
      ['Drive on the left', [['Europe', 'UK, Ireland, Malta, Cyprus'], ['Asia', 'Japan, India, Thailand, Singapore'], ['Oceania', 'Australia, New Zealand'], ['Africa', 'South Africa, Kenya']]],
      ['Bring', [['Licence', 'Your home licence'], ['International Driving Permit', 'Needed in some countries'], ['Rental papers', 'And proof of insurance']]]] }));

  A('emergencynumbers', 'out', 'Emergency Numbers', 'phone', '#d93f4c', 'Europe: 112.',
    'The emergency phone number in countries you might visit.',
    'emergency numbers abroad 911 112 999 000 police ambulance travel',
    ref({ title: 'Emergency Numbers', sub: 'Police, fire, ambulance.', note: '112 works from most mobile phones in Europe and many other places.', sections: [
      ['Numbers', [['USA, Canada', '911'], ['Most of Europe', '112'], ['UK', '999 or 112'], ['Australia', '000'], ['New Zealand', '111'], ['Japan', '110 police · 119 ambulance'], ['India', '112'], ['Mexico', '911']]]] }));

  A('postcards', 'out', 'Postcards Sent', 'mail', '#c2417a', 'Sent 6 from Lisbon.',
    'Who you sent postcards to and from where, so nobody is missed next trip.',
    'postcards sent travel list who addresses trip',
    records({ key: 'postcards', title: 'Postcards Sent', fields: [['n', 'To'], ['w', 'From where'], ['d', 'Sent', 'date']], sort: { k: 'd', desc: true }, count: '# postcards', empty: 'Add a postcard.',
      seed: [{ n: 'Grandma', w: 'Lisbon', d: D(-30) }, { n: 'Office', w: 'Lisbon', d: D(-30) }] }));

  A('longflight', 'out', 'Long Flight Kit', 'plane', '#2f6fe4', 'Neck pillow, socks, snacks.',
    'What to bring on a long flight to be comfortable.',
    'long flight kit packing comfort neck pillow headphones overnight plane',
    checklist({ key: 'longflight', title: 'Long Flight Kit', sub: 'In your personal item.', sections: [
      ['Comfort', ['Neck pillow', 'Eye mask', 'Earplugs', 'Warm socks', 'Hoodie or scarf']],
      ['Keep busy', ['Headphones', 'Downloaded shows', 'Book', 'Power bank and cable']],
      ['Health', ['Empty water bottle', 'Snacks', 'Lip balm and moisturiser', 'Medicines', 'Toothbrush']]] }));

  A('frequentflyer', 'out', 'Travel Numbers', 'hash', '#4338ca', 'Known traveler number handy.',
    'Frequent flyer, hotel and known traveler numbers, ready when you book.',
    'frequent flyer number known traveler tsa precheck global entry hotel rewards booking',
    records({ key: 'frequentflyer', title: 'Travel Numbers', fields: [['n', 'Program'], ['c', 'Number'], ['w', 'Whose']], group: 'w', count: '# numbers', empty: 'Add a number.',
      seed: [{ n: 'Known Traveler (PreCheck)', c: 'TT12345', w: 'Me' }, { n: 'Airline miles', c: 'AB123456', w: 'Me' }] }));

  A('airportcodes', 'out', 'Airport Codes', 'plane', '#0e7490', 'ORD is Chicago O’Hare.',
    'Codes for big airports, so luggage tags and boards make sense.',
    'airport codes iata three letter lax jfk ord list',
    ref({ title: 'Airport Codes', sub: 'Search by city or code.', sections: [
      ['US', [['ATL', 'Atlanta'], ['BOS', 'Boston'], ['DEN', 'Denver'], ['DFW', 'Dallas–Fort Worth'], ['JFK', 'New York JFK'], ['LGA', 'New York LaGuardia'], ['LAS', 'Las Vegas'], ['LAX', 'Los Angeles'], ['MCO', 'Orlando'], ['MIA', 'Miami'], ['ORD', 'Chicago O’Hare'], ['SEA', 'Seattle'], ['SFO', 'San Francisco']]],
      ['World', [['LHR', 'London Heathrow'], ['CDG', 'Paris'], ['AMS', 'Amsterdam'], ['FRA', 'Frankfurt'], ['DXB', 'Dubai'], ['HND', 'Tokyo Haneda'], ['YYZ', 'Toronto'], ['CUN', 'Cancún'], ['SYD', 'Sydney']]]] }));

  A('bagweight', 'out', 'Bag Weight', 'scale', '#7c5a3a', '22 kg is 48.5 lb. Under 50.',
    'Convert your bag’s weight and see how close you are to the airline limit.',
    'bag weight luggage limit 50 lb 23 kg checked baggage overweight convert',
    calc('bagweight', 'Bag Weight', 'Weigh yourself with and without the bag.',
      f('w', 'Bag weight', 22) + f('u', 'In', '', o([['kg', 'kg'], ['lb', 'lb']])) + f('lim', 'Limit', '', o([['50', '50 lb / 23 kg'], ['70', '70 lb / 32 kg'], ['22', '22 lb / 10 kg (carry-on)']])),
      R('k', 'Kilograms') + R('l', 'Pounds') + M('r', 'Room left'),
      `function go() { const lb = $('u').value === 'kg' ? v('w') * 2.2046 : v('w'), lim = +$('lim').value; put('k', num(lb / 2.2046) + ' kg'); put('l', num(lb) + ' lb'); put('r', lb <= lim ? num(lim - lb) + ' lb' : 'Over by ' + num(lb - lim) + ' lb'); }`));

  A('roadstops', 'out', 'Road Trip Stops', 'map-pin', '#ea7a24', 'Lunch at the diner by exit 42.',
    'Good stops along routes you drive often: food, clean bathrooms, gas, views.',
    'road trip stops rest stops diner gas bathroom route exits',
    records({ key: 'roadstops', title: 'Road Trip Stops', fields: [['n', 'Stop'], ['r', 'Route, e.g. To Grandma’s'], ['w', 'Why stop']], group: 'r', count: '# stops', empty: 'Add a stop.',
      seed: [{ n: 'Exit 42 diner', r: 'To Grandma’s', w: 'Pie, clean bathrooms' }, { n: 'Scenic overlook', r: 'To the lake', w: 'Views' }] }));

  A('scenicdrives', 'out', 'Scenic Drives', 'mountain', '#3f7d3a', 'Fall colours on Route 100.',
    'Beautiful drives to take, with the best season for each.',
    'scenic drives routes fall foliage views road trips weekend',
    records({ key: 'scenicdrives', title: 'Scenic Drives', fields: [['n', 'Drive'], ['s', 'Best season'], ['h', 'Hours', 'number', ' h']], toggle: { k: 'done', on: 'Driven', note: 'Driven' }, count: '# drives, % done', empty: 'Add a drive.',
      seed: [{ n: 'Lake loop', s: 'Fall', h: 2 }, { n: 'Coast road', s: 'Summer', h: 3 }] }));

  A('citynotes', 'out', 'City Notes', 'globe', '#c2417a', 'Chicago: get the deep dish at Lou’s.',
    'Tips for cities you visit: where to eat, where to stay, how to get around.',
    'city notes travel tips where to eat stay neighbourhoods guide',
    records({ key: 'citynotes', title: 'City Notes', fields: [['n', 'Tip'], ['c', 'City']], group: 'c', count: '# tips', empty: 'Add a tip.',
      seed: [{ n: 'Deep dish at the place on Wells St', c: 'Chicago' }, { n: 'Take the L from the airport', c: 'Chicago' }, { n: 'Stay in the French Quarter', c: 'New Orleans' }] }));

  A('sights', 'out', 'Sights to See', 'camera', '#6550e8', '4 of 9 done in Rome.',
    'The sights you want to see on a trip, ticked off as you go.',
    'sights to see sightseeing list tourist attractions trip must see',
    records({ key: 'sights', title: 'Sights to See', fields: [['n', 'Sight'], ['c', 'City']], group: 'c', toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# sights, % seen', empty: 'Add a sight.',
      seed: [{ n: 'Colosseum', c: 'Rome' }, { n: 'Pantheon', c: 'Rome' }, { n: 'Trevi Fountain', c: 'Rome' }] }));

  A('traveltrouble', 'out', 'Travel Trouble', 'umbrella', '#d93f4c', 'Lost bag? File before you leave the airport.',
    'What to do when a trip goes wrong: lost luggage, missed flight, lost passport, cancelled flight.',
    'travel trouble lost luggage missed flight cancelled lost passport what to do',
    ref({ title: 'Travel Trouble', sub: 'Stay calm, keep receipts.', sections: [
      ['Lost luggage', [['Before leaving the airport', 'File a report at the airline desk'], ['Keep', 'The file number and receipts for things you buy']]],
      ['Missed or cancelled flight', [['Call while in line', 'Phone the airline while you wait at the desk'], ['Ask', 'Rebooking, meals, hotel']]],
      ['Lost passport', [['Report it', 'To local police'], ['Then', 'Go to your embassy with ID and photos']]]] }));

  A('pettravel', 'out', 'Travelling with a Pet', 'paw-print', '#7c5a3a', 'Vet records and a familiar blanket.',
    'What to pack and do when travelling with a dog or cat.',
    'travel with pet dog cat packing checklist car flight vet records',
    checklist({ key: 'pettravel', title: 'Travelling with a Pet', sub: 'Check the hotel or airline rules.', sections: [
      ['Pack', ['Food and bowls', 'Leash and harness', 'Carrier or crate', 'Bed or blanket', 'Poop bags', 'Medicines', 'Toys']],
      ['Papers', ['Vet records and vaccinations', 'ID tag with your phone', 'Microchip details up to date']]] }));

  A('babytravel', 'out', 'Travelling with a Baby', 'baby', '#c2417a', 'Feed on take-off for their ears.',
    'What to bring when travelling with a baby or toddler.',
    'travel with baby toddler packing checklist flight car diapers',
    checklist({ key: 'babytravel', title: 'Travelling with a Baby', sub: 'Pack more diapers than you think.', sections: [
      ['Carry', ['Diapers and wipes', 'Change of clothes (for you too)', 'Bottles or snacks', 'Dummy or comfort toy', 'Small toys', 'Blanket']],
      ['Gear', ['Car seat', 'Stroller', 'Travel cot', 'Baby carrier']]] }));

  A('rentalcheckout', 'out', 'Vacation Rental Checkout', 'house', '#0f8a7e', 'Dishwasher on, keys in the box.',
    'The usual checkout jobs for a holiday rental, plus a sweep for things left behind.',
    'vacation rental checkout airbnb holiday home leave checklist keys',
    checklist({ key: 'rentalcheckout', title: 'Vacation Rental Checkout', sub: 'Check the host’s own list too.', sections: [
      ['Jobs', ['Start the dishwasher', 'Take out trash', 'Strip beds if asked', 'Turn off lights and AC', 'Lock doors and windows', 'Return the keys']],
      ['Left behind?', ['Chargers', 'Fridge', 'Shower', 'Under beds', 'Drawers']]] }));

  return list;
}
