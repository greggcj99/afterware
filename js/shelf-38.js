// Shelf, part thirty-eight: out and about (travel).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M } from './kit.js';

export function shelf38(doc) {
  const { list, L, G, C, P, K } = kit(doc, 'out');

  C('weekendaway', 'Weekend Away Packing', 'shopping-bag', Z.b, 'One bag, two nights.', 'A short packing list for a weekend trip.',
    'Fits in one carry-on.', [['Clothes', ['2 outfits', 'Something a bit nicer', 'Pyjamas', 'Underwear and socks', 'Comfortable shoes', 'A layer for evenings']], ['Bag', ['Toiletries', 'Phone charger', 'Medicines', 'Wallet and ID', 'Sunglasses', 'Book or tablet']]]);
  C('coldtrip', 'Cold Weather Trip Packing', 'thermometer', Z.t, 'Layers, hat, gloves.', 'What to pack for a trip somewhere cold.',
    'Layers beat one big coat.', [['Layers', ['Thermal base layers', 'Fleece or sweater', 'Waterproof winter coat', 'Warm trousers']], ['Extras', ['Hat', 'Gloves', 'Scarf', 'Wool socks', 'Waterproof boots', 'Lip balm', 'Hand warmers', 'Moisturiser']]]);
  C('familypacking', 'Family Vacation Packing', 'users', Z.p, 'Snacks, chargers, the stuffed bunny.', 'A packing list for a trip with kids.',
    'Each kid gets their own bag.', [['Kids', ['Clothes for each day plus 2', 'Pyjamas', 'Comfort toy', 'Tablet and headphones', 'Books and travel games', 'Swimsuits']], ['Shared', ['Snacks', 'Medicines and thermometer', 'Wipes and tissues', 'Plasters', 'Chargers and power bank', 'Sunscreen', 'Plastic bags for wet clothes']]]);
  C('internationaltrip', 'International Trip Checklist', 'globe', Z.i, 'Passport valid 6 months.', 'Things to do before travelling abroad.',
    'Start a month or more before.', [['Documents', ['Passport valid 6+ months after return', 'Visa if needed', 'Copies of passport (photo too)', 'Travel insurance', 'Driving permit if renting a car']], ['Money and phone', ['Tell your bank', 'Card with no foreign fees', 'Some local cash', 'Phone plan or eSIM', 'Plug adapter']], ['Health', ['Vaccines needed?', 'Medicines in original boxes', 'Enough for the trip plus extra']]]);
  C('beforefly', 'Before You Fly', 'plane', Z.b, 'Check in, liquids bag, charge everything.', 'The day before and the morning of a flight.',
    'Check in 24 hours before.', [['Day before', ['Check in online', 'Save boarding pass', 'Charge phone, laptop, headphones', 'Liquids in a clear bag', 'Weigh checked bag', 'Download shows and maps']], ['Leaving', ['ID or passport', 'Wallet', 'Phone and charger', 'Medicines in carry-on', 'Leave in time: 2 hours domestic, 3 international']]]);
  C('newcity', 'Arriving in a New City', 'map', Z.te, 'Get local transit card.', 'Things to sort out when you land somewhere new.',
    'First hour, first day.', [['First hour', ['Get local money or check card works', 'Phone data working', 'Transit card or taxi app', 'Share your location with someone']], ['First day', ['Find a pharmacy and supermarket', 'Note the hotel address in local language', 'Learn 3 key phrases', 'Walk the neighbourhood']]]);
  C('passport', 'Passport Renewal', 'globe', Z.k, 'Allow 6 to 8 weeks.', 'Steps to renew a passport (US process; other countries are similar).',
    'Start well before you travel.', [['Gather', ['Old passport', 'Renewal form (DS-82 in the US)', 'Passport photo', 'Fee']], ['Send', ['Fill in and sign the form', 'Mail or renew online', 'Note your tracking number', 'Check status online']], ['When it arrives', ['Sign it', 'Check details are right', 'Update frequent flyer accounts']]]);
  C('travelhealth', 'Travel Health Prep', 'heart-pulse', Z.r, 'Vaccines 4 to 6 weeks ahead.', 'Health things to sort before a trip.',
    'See a doctor or travel clinic early.', [['Before', ['Check vaccines needed', 'Refill prescriptions', 'Travel insurance with medical cover', 'Know your blood type and allergies']], ['Pack', ['Pain relievers', 'Stomach medicine', 'Plasters', 'Hand sanitiser', 'Insect repellent', 'Sunscreen', 'Water bottle with filter']]]);
  C('solotravel', 'Solo Travel Safety', 'map-pin', Z.v, 'Share your plans with someone.', 'Ways to stay safe travelling alone.',
    'Trust your gut.', [['Before', ['Share your itinerary', 'Book first night before arriving', 'Copies of documents in the cloud', 'Save emergency numbers']], ['There', ['Check in with someone daily', 'Arrive in daylight', 'Keep a little cash separate', 'Don’t say you’re alone', 'Watch your drink']]]);
  C('lostluggage', 'Lost Luggage', 'package', Z.am, 'Report before leaving the airport.', 'What to do when your bag doesn’t arrive.',
    'Keep every receipt.', [['At the airport', ['Report it at the airline desk', 'Get a file reference number', 'Give a delivery address', 'Ask what they’ll pay for']], ['After', ['Keep receipts for things you buy', 'Follow up daily', 'After 21 days, claim it as lost', 'Check your credit card cover']]]);
  C('flightcancelled', 'Flight Cancelled', 'plane', Z.r, 'Call while standing in line.', 'What to do when a flight is cancelled or badly delayed.',
    'Act fast; seats go quickly.', [['Right away', ['Rebook in the app', 'Call the airline while in line', 'Check other airports and flights']], ['Ask for', ['Meal vouchers', 'Hotel if overnight', 'Refund if you don’t travel', 'Compensation (EU and UK rules)']], ['After', ['Keep receipts', 'Claim travel insurance']]]);
  C('hotelcheckout', 'Hotel Check-Out', 'key', Z.b, 'Safe, chargers, bathroom hook.', 'The last sweep before leaving a hotel room.',
    'Look everywhere twice.', [['Check', ['Room safe', 'Chargers in the walls', 'Bathroom hooks and shower', 'Under the bed', 'Wardrobe and drawers', 'Fridge', 'Bedside table']], ['Leaving', ['Check the bill', 'Return the key', 'Tip for housekeeping']]]);

  G('airportsecurity', 'Airport Security Rules', 'plane', Z.k, 'Liquids: 3.4 oz, one quart bag.', 'What you can take through security (US TSA rules; most countries are similar).',
    'Check your airline and country before you go.', [['Liquids (3-1-1)', [['Each container', '3.4 oz (100 ml) or less'], ['Bag', 'All in one clear quart bag'], ['Per person', 'One bag'], ['Exceptions', 'Medicines, baby formula and breast milk']]],
      ['Carry-on only', [['Lithium batteries', 'Power banks, spare batteries'], ['Medicines', 'Keep in your carry-on'], ['Laptop', 'May need to come out of the bag']]],
      ['Not allowed in carry-on', [['Knives', 'Any size'], ['Tools over 7 in', ''], ['Sports bats and clubs', '']]]]);
  G('travelinsurance', 'Travel Insurance', 'umbrella', Z.b, 'Medical cover matters most.', 'What travel insurance covers and what to look for.',
    'Read what’s excluded.', [['Main covers', [['Medical', 'Doctor and hospital abroad; most important'], ['Evacuation', 'Getting you home if very ill'], ['Cancellation', 'Money back if you can’t go'], ['Delay', 'Meals and hotels when stuck'], ['Baggage', 'Lost or delayed bags']]],
      ['Check', [['Pre-existing conditions', 'Often excluded unless declared'], ['Adventure sports', 'May need add-on'], ['Credit card', 'May already cover some']]]]);
  G('trustedtraveler', 'Trusted Traveler Programs', 'star', Z.g, 'Global Entry includes PreCheck.', 'Programs that speed up airport security and customs (US).',
    'Many credit cards pay the fee.', [['Programs', [['TSA PreCheck', 'Faster US security; 5 years'], ['Global Entry', 'Faster customs into the US; includes PreCheck'], ['NEXUS', 'US and Canada; includes Global Entry'], ['CLEAR', 'Private, uses face or eye scan'], ['Mobile Passport Control', 'Free app for US customs']]]]);
  G('traintravel', 'Train Travel Tips', 'train-front', Z.i, 'Book early for cheap fares.', 'Tips for travelling by train.',
    'No security lines, lots of legroom.', [['Booking', [['Book early', 'Cheapest fares sell first'], ['Rail passes', 'Worth it for many trips'], ['Reservations', 'Some trains need seat reservations']]],
      ['On board', [['Arrive', '15 to 30 minutes early'], ['Luggage', 'Racks above and at the ends'], ['Food', 'Bring your own; café cars are pricey'], ['Quiet car', 'No calls or loud talk']]]]);
  G('planeseat', 'Picking a Plane Seat', 'plane', Z.t, 'Over the wing: least bumpy.', 'Which seats to choose on a plane, and why.',
    'Choose by what matters to you.', [['Seats', [['Window', 'Views, wall to lean on'], ['Aisle', 'Easy to get up, more leg stretch'], ['Over the wing', 'Least turbulence'], ['Front', 'Off first, quieter'], ['Exit row', 'Legroom; must help in emergency'], ['Bulkhead', 'Legroom, but bags go up']]],
      ['Avoid', [['Last row', 'May not recline, near toilets'], ['Row before exit row', 'Often doesn’t recline']]]]);
  G('metricsheet', 'Metric Cheat Sheet', 'ruler', Z.b, '20°C is a nice day.', 'Quick metric sense for travellers.',
    'Rough is good enough.', [['Temperature', [['0°C', 'Freezing, 32°F'], ['10°C', 'Cool, 50°F'], ['20°C', 'Mild, 68°F'], ['30°C', 'Hot, 86°F']]],
      ['Distance and speed', [['1 km', '0.6 miles'], ['100 km/h', '62 mph'], ['1 m', 'About 3.3 feet']]], ['Weight and volume', [['1 kg', '2.2 lb'], ['1 litre', 'About a quart'], ['500 g', 'About a pound']]]]);
  G('touristscams', 'Tourist Scams', 'bell', Z.r, 'Friendship bracelet? Walk on.', 'Common tricks used on tourists, and how to avoid them.',
    'If it feels off, walk away.', [['Scams', [['Taxi with no meter', 'Agree a price or use an app'], ['Bracelet or rose', 'Put on you, then pay demanded'], ['Closed attraction', 'A stranger says it’s shut, sends you to a shop'], ['Spilled on you', 'Helper picks your pocket'], ['Fake police', 'Ask to see wallet; ask for ID, go to a station'], ['Petition', 'Signing while someone steals']]]]);
  G('altitude', 'Altitude Sickness', 'mountain', Z.te, 'Over 8,000 ft? Go slow.', 'Signs of altitude sickness and how to avoid it.',
    'Above about 8,000 ft (2,500 m).', [['Avoid it', [['Go up slowly', 'Under 1,600 ft a day above 10,000'], ['Drink water', 'Lots of it'], ['Skip alcohol', 'First 48 hours'], ['Sleep low', 'Climb high, sleep low']]],
      ['Signs', [['Mild', 'Headache, tired, poor sleep, nausea'], ['Serious', 'Confusion, breathless at rest, cough: go down now']]]]);
  G('motionsickness', 'Motion Sickness', 'waves', Z.g, 'Look at the horizon.', 'Ways to prevent motion sickness in cars, boats and planes.',
    'Prevention works better than cure.', [['Where to sit', [['Car', 'Front seat, or drive'], ['Boat', 'Middle, low, on deck'], ['Plane', 'Over the wing'], ['Train', 'Facing forward']]],
      ['What helps', [['Look far away', 'At the horizon'], ['Fresh air', 'Crack a window'], ['Ginger', 'Sweets or tea'], ['Medicine', 'Take before you travel'], ['Avoid', 'Reading, screens, heavy meals']]]]);
  G('packingtips', 'How to Pack a Suitcase', 'shopping-bag', Z.br, 'Roll soft things, shoes at the wheels.', 'Pack more, wrinkle less.',
    'Lay it all out, then take out a third.', [['Tips', [['Roll', 'T-shirts, jeans, soft clothes'], ['Fold', 'Shirts and blazers'], ['Shoes', 'At the wheel end, in bags'], ['Fill gaps', 'Socks inside shoes'], ['Cubes', 'Packing cubes keep it tidy'], ['Liquids', 'In a bag, tops taped'], ['Wear', 'Your bulkiest things on the plane']]]]);

  L('tripideas', 'Trip Ideas', 'map', Z.o, 'Lisbon in spring.', 'Places you want to go, when, and roughly what it’d cost.',
    [['n', 'Place'], ['w', 'Best time'], ['a', 'Rough cost', 'money']], { right: 'a', toggle: { k: 'done', on: 'Been', note: 'Been there' }, count: '# ideas', seed: [{ n: 'Lisbon', w: 'April to June', a: 2500 }, { n: 'Grand Canyon', w: 'Fall', a: 1200 }] });
  L('itinerary', 'Itinerary', 'calendar', Z.b, 'Day 2, 9 am: museum.', 'Day-by-day plan for a trip: where to be and when.',
    [['w', 'What'], ['d', 'Day', 'date'], ['t', 'Time', 'time'], ['n', 'Notes or booking number']], { group: 'd', sort: { k: 't' }, pastFade: 'd', seed: [{ w: 'Flight out', d: D(10), t: '07:30', n: 'Gate opens 6:45' }, { w: 'Hotel check-in', d: D(10), t: '15:00', n: '' }, { w: 'Museum', d: D(11), t: '09:00', n: 'Tickets in email' }] });
  L('forgotpack', 'Things I Forgot to Pack', 'list-todo', Z.r, 'Phone charger, again.', 'Every time you forget something, add it. Check this list before the next trip.',
    [['n', 'What I forgot'], ['w', 'Trip']], { count: '# things to remember', seed: [{ n: 'Phone charger', w: 'Chicago' }, { n: 'Swimsuit', w: 'Beach weekend' }] });
  L('giftshome', 'Gifts to Bring Home', 'gift', Z.p, 'Chocolate for the neighbours.', 'People to bring something back for, and what you got.',
    [['n', 'For'], ['w', 'Idea'], ['a', 'Cost', 'money']], { right: 'a', toggle: { k: 'got', on: 'Got it', note: 'Got it' }, total: { k: 'a', label: '# gifts, $' }, seed: [{ n: 'Neighbours', w: 'Chocolate', a: 10 }, { n: 'Cat sitter', w: 'Local tea', a: 15 }] });

  P('getaways', 'Weekend Getaway Ideas', 'car', Z.te, 'A cabin with no Wi-Fi.', 'Ideas for a short break. Add the places near you.',
    'Two days, somewhere new.', 'Pick a getaway', ['A cabin in the woods', 'A small town you’ve never visited', 'A city museum weekend', 'A beach town off-season', 'A national or state park', 'A wine or brewery region', 'A lake with boat hire', 'A hot springs town', 'A train trip somewhere', 'A bed and breakfast'], 'Add a place');

  K('hotelvsrental', 'Hotel vs Vacation Rental', 'house', Z.br, 'Rental saves $180 for 4 people.', 'Compare a hotel with a holiday rental, fees and meals included.',
    'Rentals often have cleaning fees; hotels mean eating out.', f('h', 'Hotel per night ($)', 180) + f('r', 'Rental per night ($)', 220) + f('n', 'Nights', 4) + f('c', 'Rental cleaning fee ($)', 120) + f('m', 'Meals saved cooking ($/day)', 60, undefined, true),
    R('ht', 'Hotel') + R('rt', 'Rental (after meals saved)') + M('d', 'Cheaper'), `function go() { const ht = v('h') * v('n'), rt = v('r') * v('n') + v('c') - v('m') * v('n'); put('ht', $$(ht)); put('rt', $$(rt)); put('d', (ht < rt ? 'Hotel by ' : 'Rental by ') + $$(Math.abs(ht - rt))); }`);
  K('pointsvalue', 'Points Value', 'star', Z.y, '1.4 cents a point.', 'What your miles or points are worth on a booking.',
    'Over about 1 cent a point is usually a good use.', f('c', 'Cash price ($)', 420) + f('p', 'Points needed', 30000) + f('t', 'Taxes and fees ($)', 0),
    M('v', 'Cents per point'), `function go() { put('v', v('p') ? num((v('c') - v('t')) / v('p') * 100, 2) + '¢' : '–'); }`);
  K('flightcarbon', 'Flight Carbon', 'plane', Z.g, 'NY to LA: about 0.5 t CO₂ each way.', 'A rough estimate of a flight’s carbon footprint per passenger.',
    'Economy, about 0.15 kg CO₂ per passenger mile (more for short flights).', f('m', 'Miles one way', 2450) + f('r', 'Trip', '2', o([['1', 'One way'], ['2', 'Round trip']])) + f('c', 'Class', '1', o([['1', 'Economy'], ['1.5', 'Premium economy'], ['2.9', 'Business']])),
    R('kg', 'Kilograms CO₂') + M('t', 'Tonnes CO₂'), `function go() { const k = v('m') * +$('r').value * +$('c').value * (v('m') < 500 ? 0.25 : 0.15); put('kg', num(k, 0)); put('t', num(k / 1000, 2)); }`);
  K('driveorfly', 'Drive or Fly?', 'car', Z.o, 'Driving saves $640 for a family of 4.', 'Compare cost and time to drive or fly a trip.',
    '', f('d', 'Miles one way', 500) + f('p', 'Travellers', 4) + f('t', 'Plane ticket ($ each)', 220) + f('mpg', 'Car MPG', 28) + f('g', 'Gas ($/gal)', 3.4) + f('x', 'Airport extras ($: parking, bags)', 120),
    R('dc', 'Drive, round trip') + R('fc', 'Fly, round trip') + R('dt', 'Drive time each way') + M('a', 'Cheaper'),
    `function go() { const dc = v('mpg') ? v('d') * 2 / v('mpg') * v('g') : 0, fc = v('p') * v('t') + v('x'); put('dc', $$(dc)); put('fc', $$(fc)); put('dt', num(v('d') / 60, 1) + ' h'); put('a', (dc < fc ? 'Drive, by ' : 'Fly, by ') + $$(Math.abs(dc - fc))); }`);
  K('perdiem', 'Per Diem Budget', 'wallet', Z.k, '$79 a day for meals.', 'Daily allowance for a work trip and how much you have left.',
    '', f('a', 'Daily allowance ($)', 79) + f('d', 'Days', 4) + f('s', 'Spent so far ($)', 140),
    R('t', 'Total allowance') + M('l', 'Left'), `function go() { const t = v('a') * v('d'); put('t', $$(t)); put('l', $$(t - v('s'))); }`);

  return list;
}
