// Shelf, part forty: out and about (around town, errands and days out).
import { kit, Z } from './kit2.js';
import { D, f, R, M } from './kit.js';

export function shelf40(doc) {
  const { list, L, G, C, P, K } = kit(doc, 'out');
  const spot = (k, n, i, c, b, a, what, seed) => L(k, n, i, c, b, a, [['n', what], ['w', 'Where'], ['note', 'Notes']], { toggle: { k: 'done', on: 'Been', note: 'Been' }, count: '# places', seed });

  spot('totry', 'Restaurants to Try', 'utensils', Z.r, 'The new ramen place.', 'Restaurants people recommend, so you remember when choosing.', 'Restaurant', [{ n: 'Ramen Ya', w: 'Downtown', note: 'Sam says the spicy miso' }]);
  spot('brunch', 'Brunch Spots', 'coffee', Z.y, 'Best pancakes: Corner Café.', 'Brunch places, what’s good and whether they take bookings.', 'Place', [{ n: 'Corner Café', w: 'Main St', note: 'Pancakes; no bookings' }]);
  spot('foodtrucks', 'Food Trucks', 'utensils', Z.o, 'Taco truck, Tuesdays at the park.', 'Food trucks you like, where and when they park.', 'Truck', [{ n: 'Taco Loco', w: 'Park, Tuesdays', note: 'Al pastor' }]);
  spot('favshops', 'Favourite Shops', 'shopping-bag', Z.p, 'Bookshop on 5th: great kids section.', 'Local shops you like and what they’re good for.', 'Shop', [{ n: 'Paper & Ink', w: '5th Ave', note: 'Cards, kids books' }]);
  spot('happyhours', 'Happy Hours', 'droplet', Z.am, 'Half-price wings, 4 to 6.', 'Happy hours and deals nearby, and the times.', 'Place and deal', [{ n: 'Half-price wings', w: 'The Tap Room, 4–6', note: '' }]);
  spot('classes', 'Classes to Take', 'graduation-cap', Z.i, 'Pottery, Thursday nights.', 'Local classes you want to try: cooking, pottery, languages.', 'Class', [{ n: 'Pottery wheel', w: 'Community centre', note: 'Thursdays, $25' }]);
  spot('meetups', 'Meetups and Clubs', 'users', Z.te, 'Run club, Saturdays 8 am.', 'Local groups and clubs, when they meet and how to join.', 'Group', [{ n: 'Run club', w: 'Coffee shop, Sat 8 am', note: 'All paces' }]);

  L('pizzaranks', 'Pizza Rankings', 'utensils', Z.r, '#1: Tony’s, 5 stars.', 'Rank every pizza place you try.',
    [['n', 'Place'], ['r', 'Rating', 'stars'], ['note', 'Best pizza there']], { sort: { k: 'r', desc: true }, right: 'r', count: '# places ranked', seed: [{ n: 'Tony’s', r: 5, note: 'Pepperoni' }, { n: 'Slice Bros', r: 3, note: 'Late night' }] });
  L('busroutes', 'Bus Routes', 'bus', Z.b, 'No. 12: home to work, 22 min.', 'Buses and trains you use, the stops and how long they take.',
    [['n', 'Route'], ['f', 'From – to'], ['m', 'Minutes', 'number', ' min']], { right: 'm', count: '# routes', seed: [{ n: 'Bus 12', f: 'Elm St to Downtown', m: 22 }] });
  L('theatremovies', 'Movies in Theatres', 'film', Z.v, 'See the space one on the big screen.', 'Films you want to catch in a cinema before they leave.',
    [['n', 'Film'], ['d', 'Out', 'date']], { sort: { k: 'd' }, toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# films', seed: [{ n: 'The big space one', d: D(5) }] });
  L('comedyshows', 'Comedy Shows', 'smile', Z.y, 'Open mic, first Fridays.', 'Comedians and shows to see, and ones you’ve seen.',
    [['n', 'Comedian or show'], ['d', 'Date', 'date'], ['w', 'Venue']], { sort: { k: 'd' }, pastFade: 'd', count: '# shows', seed: [] });
  L('recleague', 'Rec League', 'trophy', Z.g, 'Next game: Thursday, Field 3.', 'Your rec league schedule and results.',
    [['n', 'Opponent'], ['d', 'Date', 'date'], ['w', 'Field'], ['s', 'Score']], { sort: { k: 'd' }, pastFade: 'd', count: '# games', seed: [{ n: 'Blue Sox', d: D(4), w: 'Field 3', s: '' }] });
  L('yardsales', 'Yard Sales This Weekend', 'tag', Z.o, '3 on Saturday morning.', 'Yard and estate sales to visit, with times and addresses.',
    [['n', 'Address'], ['t', 'Starts', 'time'], ['w', 'What’s there']], { sort: { k: 't' }, toggle: { k: 'done', on: 'Visited', note: 'Visited' }, seed: [{ n: '22 Oak Lane', t: '08:00', w: 'Kids’ stuff, tools' }] });

  C('dmv', 'DMV Visit', 'car', Z.k, 'Book online, bring two proofs of address.', 'What to bring to the DMV so you only go once.',
    'Book an appointment online if you can.', [['Bring', ['Current licence or ID', 'Proof of identity (passport or birth certificate)', 'Social Security number', 'Two proofs of address', 'Forms filled in', 'Payment (check if they take cards)', 'Glasses for the eye test']], ['Tips', ['Go mid-week, mid-morning', 'Charge your phone', 'Check what you can do online first']]]);
  C('voting', 'Voting Day', 'flag', Z.b, 'Check your polling place.', 'Everything to get ready for voting.',
    'Plan when you’ll go.', [['Before', ['Check you’re registered', 'Find your polling place', 'Look at a sample ballot', 'Check ID rules in your state', 'Request a mail ballot if needed']], ['On the day', ['Bring ID if needed', 'Know polling hours', 'If in line when polls close, stay in line']]]);
  C('juryduty', 'Jury Duty', 'users', Z.k, 'Summons, ID, a book.', 'What to bring and expect for jury duty.',
    'Check the night before if you still need to go.', [['Before', ['Tell your employer', 'Check in online or by phone the night before', 'Plan parking or transit']], ['Bring', ['Summons', 'Photo ID', 'Book or tablet', 'Charger', 'Snacks and water', 'A sweater (courts are cold)']]]);
  C('interview', 'Job Interview Day', 'briefcase', Z.i, 'Three questions to ask them.', 'Getting ready for a job interview.',
    'Arrive 10 minutes early.', [['Prepare', ['Research the company', 'Re-read the job description', 'Three stories about your work', 'Three questions to ask them', 'Plan the route or test the video link']], ['Bring', ['Copies of your CV', 'Notebook and pen', 'List of references']], ['After', ['Thank-you email the same day', 'Note what went well']]]);
  C('countyfair', 'County Fair Day', 'party-popper', Z.p, 'Cash, sunscreen, wipes.', 'A packing list for a fair or carnival.',
    'Go early for shorter lines.', [['Bring', ['Cash', 'Sunscreen', 'Hats', 'Hand wipes', 'Water bottles', 'Comfortable shoes', 'Bag for prizes']], ['Plan', ['Check ride height limits', 'Pick a meeting spot', 'Note where you parked']]]);
  C('fireworks', 'Fireworks Night', 'sparkles', Z.i, 'Blanket, bug spray, ear defenders.', 'What to bring to watch fireworks.',
    'Arrive early for a spot.', [['Bring', ['Blankets or chairs', 'Bug spray', 'Snacks and drinks', 'Ear defenders for kids', 'Flashlight', 'A layer for later']], ['Pets', ['Keep them home and inside', 'Close curtains, play music']]]);
  C('outdoorconcert', 'Outdoor Concert', 'music', Z.v, 'Low chairs, earplugs, poncho.', 'Packing list for a concert on a lawn or in a park.',
    'Check what bags are allowed.', [['Bring', ['Tickets on your phone', 'Low chairs or blanket', 'Earplugs', 'Poncho', 'Sunscreen', 'Power bank', 'Clear bag if required']], ['Plan', ['Parking or ride home', 'Meeting spot if separated']]]);
  C('stadium', 'Stadium Day', 'trophy', Z.r, 'Clear bag, team shirt, tickets.', 'What to bring to a big game.',
    'Check the stadium bag policy.', [['Bring', ['Tickets on your phone', 'Clear bag', 'Team colours', 'Sunscreen or a jacket', 'Ear defenders for kids', 'Power bank']], ['Plan', ['Parking pass or transit', 'Arrive for warm-ups', 'Meeting spot']]]);
  C('waterpark', 'Water Park Day', 'waves', Z.b, 'Swim nappies, water shoes, locker cash.', 'Packing list for a water park.',
    'Arrive at opening.', [['Wear', ['Swimsuit under clothes', 'Water shoes', 'Rash guard']], ['Bag', ['Towels', 'Sunscreen (reapply)', 'Waterproof phone case', 'Cash or card for lockers', 'Dry clothes', 'Swim nappies for babies', 'Goggles']]]);
  C('pumpkinpatch', 'Pumpkin Patch', 'leaf', Z.o, 'Boots, wagon, cash.', 'Packing list for a pumpkin patch or fall farm day.',
    'Muddy shoes are part of it.', [['Bring', ['Boots', 'Layers', 'Cash', 'Wagon for little ones', 'Hand wipes', 'Bags for pumpkins', 'Camera']], ['Pick a good pumpkin', ['Firm, no soft spots', 'Green, sturdy stem', 'Sits flat']]]);
  C('applepicking', 'Apple Picking', 'apple', Z.r, 'Twist and lift, don’t pull.', 'What to bring and how to pick apples.',
    'Check the orchard’s picking calendar.', [['Bring', ['Bags or a basket', 'Comfortable shoes', 'Sunscreen', 'Water', 'Cash']], ['Picking', ['Twist and lift up, don’t pull', 'Pick from the outside of the tree', 'Don’t shake branches', 'Store cool, away from other produce']]]);
  C('treefarm', 'Christmas Tree Farm', 'gift', Z.g, 'Measure the ceiling first.', 'Getting a fresh tree from a farm or lot.',
    'Measure before you go.', [['Bring', ['Ceiling height and stand size', 'Gloves', 'Rope or straps', 'Old blanket for the roof', 'Saw (if not provided)']], ['Choosing', ['Shake it: few needles fall', 'Bend a needle: should snap, not break', 'Check the trunk fits the stand']], ['At home', ['Fresh cut off the trunk', 'Water right away', 'Away from heaters']]]);
  C('rideshare', 'Rideshare Safety', 'car', Z.k, 'Check the plate before you get in.', 'Simple steps to stay safe in a ride-hailing car.',
    'Wait inside until it arrives.', [['Before you get in', ['Match the plate and car', 'Ask “Who are you here for?”', 'Check the driver photo']], ['During', ['Sit in the back', 'Share your trip with a friend', 'Seatbelt on', 'Follow along on your map']]]);
  C('walkhome', 'Walking Home Safely', 'footprints', Z.v, 'Tell someone you’re leaving.', 'Ways to feel safer walking home at night.',
    'Trust your instincts.', [['Do', ['Tell someone your route and when you leave', 'Stick to lit, busy streets', 'Keep one earbud out', 'Have keys ready', 'Share your location']], ['If worried', ['Walk into a shop or busy place', 'Call someone', 'Cross the street']]]);

  G('shipping', 'Shipping a Package', 'package', Z.am, 'Measure, weigh, compare carriers.', 'How to pack and send a parcel without overpaying.',
    'Compare a few carriers.', [['Pack', [['Box', 'Sturdy, a little bigger than the item'], ['Padding', '2 inches all round'], ['Tape', 'H pattern on top and bottom'], ['Label', 'Old labels removed']]],
      ['Price', [['Weight', 'Weigh it at home'], ['Size', 'Big light boxes can cost more (dimensional weight)'], ['Flat rate', 'Good for small heavy things'], ['Insurance', 'For anything valuable']]]]);
  G('menuwords', 'Menu Words', 'book-open', Z.br, 'Confit: slowly cooked in its own fat.', 'Fancy restaurant menu words, in plain English.',
    'What it actually is.', [['Words', [['Aioli', 'Garlic mayonnaise'], ['Au jus', 'With its cooking juices'], ['Carpaccio', 'Very thin raw slices'], ['Confit', 'Slow-cooked in fat'], ['Coulis', 'Smooth fruit or veg sauce'], ['Crudo', 'Raw fish, dressed'], ['Gratin', 'Baked with a browned top'], ['Reduction', 'Sauce simmered down'], ['Tartare', 'Finely chopped, raw'], ['Velouté', 'Smooth, creamy sauce or soup']]]]);
  G('coffeemenu', 'Coffee Shop Menu', 'coffee', Z.br, 'Flat white: less foam than a latte.', 'What the drinks on a coffee shop menu are.',
    'Espresso plus milk, in different amounts.', [['Drinks', [['Espresso', 'A small strong shot'], ['Americano', 'Espresso and hot water'], ['Cappuccino', 'Espresso, steamed milk, lots of foam'], ['Latte', 'Espresso, lots of steamed milk'], ['Flat white', 'Like a latte, less foam, stronger'], ['Macchiato', 'Espresso with a dab of foam'], ['Cortado', 'Espresso and equal warm milk'], ['Mocha', 'Latte with chocolate'], ['Cold brew', 'Steeped cold for hours, smooth']]]]);
  G('sushimenu', 'Sushi Menu', 'utensils', Z.r, 'Nigiri: fish on rice.', 'Sushi words and what to order if you’re new to it.',
    'Start with cooked rolls if unsure.', [['Kinds', [['Nigiri', 'Slice of fish on rice'], ['Sashimi', 'Fish only, no rice'], ['Maki', 'Rolled in seaweed'], ['Uramaki', 'Rice on the outside'], ['Temaki', 'Hand roll, a cone']]],
      ['Fish', [['Maguro', 'Tuna'], ['Sake', 'Salmon'], ['Hamachi', 'Yellowtail'], ['Ebi', 'Cooked shrimp'], ['Unagi', 'Grilled eel, sweet sauce']]],
      ['Starter rolls', [['California roll', 'Crab, avocado, cucumber'], ['Cucumber roll', 'Vegetarian']]]]);

  P('whereeat', 'Where Should We Eat?', 'utensils', Z.o, 'Thai tonight.', 'End the “I don’t know, where do you want to go?” loop. Add your local places.',
    'Settle it.', 'Pick a place', ['Thai', 'Pizza', 'Sushi', 'Burgers', 'Mexican', 'Indian', 'Diner', 'Italian', 'Ramen', 'Barbecue'], 'Add a place');
  P('intown', 'Things to Do in Town', 'map', Z.te, 'Try the climbing gym.', 'Ideas for a free afternoon nearby. Add your own.',
    'Something new nearby.', 'Pick one', ['Visit the library', 'Try a new café', 'Climbing gym', 'Mini golf', 'A museum’s free day', 'Bowling', 'Walk a new neighbourhood', 'Matinee movie', 'Farmers market', 'Escape room'], 'Add an idea');

  K('walktime', 'Walking Time', 'footprints', Z.g, '1.5 miles: 30 minutes.', 'How long a walk will take.',
    'About 3 mph is an easy pace.', f('d', 'Distance (mi)', 1.5) + f('p', 'Pace (mph)', 3),
    R('st', 'Steps, roughly') + M('t', 'Time'), `function go() { const m = v('p') ? v('d') / v('p') * 60 : 0; put('t', Math.floor(m / 60) ? Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' min' : Math.round(m) + ' min'); put('st', num(v('d') * 2100, 0)); }`);
  K('whenleave', 'When to Leave', 'clock', Z.b, 'Leave at 8:35.', 'What time to leave to arrive on time, with a buffer.',
    '', f('a', 'Arrive by', '09:30', 'type="time"') + f('t', 'Travel (min)', 40) + f('b', 'Buffer (min)', 15) + f('p', 'Parking or walking (min)', 5),
    M('l', 'Leave at'), `function go() { const [h, m] = ($('a').value || '0:0').split(':').map(Number); const d = new Date(); d.setHours(h, m - v('t') - v('b') - v('p'), 0); put('l', d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); }`);
  K('gasdetour', 'Cheaper Gas Worth It?', 'droplet', Z.o, 'Saves $1.20 after the drive.', 'Is driving further for cheaper fuel actually worth it?',
    '', f('n', 'Nearby price ($/gal)', 3.59) + f('c', 'Cheaper price ($/gal)', 3.39) + f('g', 'Gallons to buy', 12) + f('x', 'Extra miles round trip', 6) + f('m', 'Your MPG', 28),
    R('sv', 'Saved on fuel') + R('cs', 'Cost of the extra drive') + M('a', 'Worth it?'),
    `function go() { const sv = (v('n') - v('c')) * v('g'), cs = v('m') ? v('x') / v('m') * v('c') : 0; put('sv', $$(sv)); put('cs', $$(cs)); put('a', sv > cs ? 'Yes, saves ' + $$(sv - cs) : 'No, costs ' + $$(cs - sv)); }`);

  return list;
}
