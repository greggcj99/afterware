// Shelf, part twenty-two: out and about (around town and outdoors).
import { records, checklist, ref, picker, timing } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf22(doc) {
  const { list, A } = shelfOf(doc);

  A('sunscreen', 'out', 'Sunscreen Timer', 'sun', '#ea7a24', 'Reapply in 1:12.',
    'Reminds you to reapply sunscreen every two hours, or sooner after swimming.',
    'sunscreen timer reapply sun protection beach pool spf reminder',
    {
      css: '.big{text-align:center;padding:30px 16px;margin-top:18px}.big b{display:block;font:600 56px/1.1 var(--serif);margin:8px 0}.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1;min-height:42px}.seg button.on{background:var(--accent);color:#fff}',
      body: '<h1>Sunscreen Timer</h1><div class="mute">Set it when you put sunscreen on.</div><div class="seg" id="seg"><button data-m="120">2 hours</button><button data-m="80">80 min (water)</button><button data-m="40">40 min</button></div><div class="card big"><span class="mute" id="k">Reapply in</span><b id="t">–</b></div><button class="primary" id="go" style="width:100%;margin-top:12px">I just put it on</button>',
      js: timing + `let s = load('sunscreen', { m: 120, at: 0 });
function show() { document.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', +b.dataset.m === s.m));
  if (!s.at) { $('t').textContent = '–'; $('k').textContent = 'Not on yet'; return; }
  const left = s.at + s.m * 60000 - Date.now();
  if (left <= 0) { $('t').textContent = 'Now'; $('k').textContent = 'Time to reapply'; if (!s.beeped) { s.beeped = 1; keep('sunscreen', s); beep(); } return; }
  $('k').textContent = 'Reapply in'; const sec = Math.ceil(left / 1000); $('t').textContent = Math.floor(sec / 3600) + ':' + String(Math.floor((sec % 3600) / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
$('seg').onclick = (e) => { const m = e.target.dataset.m; if (m) { s.m = +m; keep('sunscreen', s); show(); } };
$('go').onclick = () => { s.at = Date.now(); s.beeped = 0; keep('sunscreen', s); show(); };
setInterval(show, 1000); show();`,
    });

  A('uvindex', 'out', 'UV Index Guide', 'sun', '#ca8a04', 'UV 8: shade at midday.',
    'What each UV index number means and how to protect your skin.',
    'uv index guide sun protection burn time shade sunscreen what it means',
    ref({ title: 'UV Index Guide', sub: 'Check your weather app for today’s number.', sections: [
      ['UV index', [['0–2 Low', 'Sunglasses on bright days'], ['3–5 Moderate', 'Sunscreen, hat, shade at midday'], ['6–7 High', 'Cover up, SPF 30+, reapply'], ['8–10 Very high', 'Avoid midday sun, burn in under 20 min'], ['11+ Extreme', 'Stay in shade 10 am–4 pm']]]] }));

  A('lightning', 'out', 'Lightning Distance', 'zap', '#4338ca', '10 seconds: about 2 miles.',
    'Count the seconds between the flash and the thunder to see how far away the storm is.',
    'lightning distance thunder seconds storm how far away miles flash',
    calc('lightning', 'Lightning Distance', 'If you can hear thunder, go inside.',
      f('s', 'Seconds from flash to thunder', 10, undefined, true),
      R('km', 'Kilometres') + M('mi', 'Miles away'),
      `function go() { put('mi', num(v('s') / 5) + ' mi'); put('km', num(v('s') / 3) + ' km'); }`));

  A('storehours', 'out', 'Store Hours', 'clock', '#2f6fe4', 'Pharmacy closes at 7 on Sundays.',
    'Opening hours for places you go, especially the odd ones like the dump or the post office.',
    'store hours opening times pharmacy post office dump library local shops',
    records({ key: 'storehours', title: 'Store Hours', fields: [['n', 'Place'], ['h', 'Hours']], sort: { k: 'n' }, count: '# places', empty: 'Add a place.',
      seed: [{ n: 'Pharmacy', h: 'Mon–Sat 9–9, Sun 10–7' }, { n: 'Post office', h: 'Mon–Fri 8:30–5, Sat 9–12' }, { n: 'Town dump', h: 'Wed and Sat 7–3' }] }));

  A('farmersmarket', 'out', 'Farmers Market', 'carrot', '#3f7d3a', 'Eggs from the stand by the fountain.',
    'Stalls you like at the farmers market and what they’re good for.',
    'farmers market stalls vendors produce eggs local favourite',
    records({ key: 'farmersmarket', title: 'Farmers Market', fields: [['n', 'Stall'], ['g', 'Good for']], sort: { k: 'n' }, count: '# stalls', empty: 'Add a stall.',
      seed: [{ n: 'Hill Farm', g: 'Eggs, greens' }, { n: 'Bread lady', g: 'Sourdough, Saturdays only' }, { n: 'Orchard stand', g: 'Apples, cider' }] }));

  A('thriftfinds', 'out', 'Thrift Finds', 'tag', '#c2417a', 'Wool coat, $12.',
    'Great finds from thrift stores and yard sales, and what you paid.',
    'thrift finds second hand bargains yard sale goodwill vintage paid',
    records({ key: 'thriftfinds', title: 'Thrift Finds', fields: [['n', 'Find'], ['w', 'Where'], ['p', 'Paid', 'money']], right: 'p', total: { k: 'p', label: '# finds, $ spent' }, empty: 'Add a find.',
      seed: [{ n: 'Wool coat', w: 'Goodwill', p: 12 }, { n: 'Cast iron pan', w: 'Yard sale', p: 5 }] }));

  A('haircuts', 'out', 'Haircuts', 'scissors', '#6550e8', 'Due for a trim in 5 days.',
    'When each person last had a haircut, who did it and what was asked for, with the next one due.',
    'haircuts barber salon last cut next due stylist what i asked',
    records({ key: 'haircuts', title: 'Haircuts', fields: [['n', 'Who'], ['d', 'Next cut', 'date'], ['s', 'Where, and what to ask for']], sort: { k: 'd' }, dueIn: 'd', count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Me', d: D(5), s: 'Sam at Main St, #3 on the sides' }, { n: 'Kids', d: D(20), s: 'Kids Cuts, short' }] }));

  A('events', 'out', 'Things On This Month', 'calendar', '#d93f4c', 'Street fair on Saturday.',
    'Local events you might go to: fairs, concerts, shows, markets.',
    'local events this month fairs concerts shows markets what is on town',
    records({ key: 'localevents', title: 'Things On This Month', fields: [['n', 'Event'], ['d', 'Date', 'date'], ['w', 'Where']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# events', empty: 'Add an event.',
      seed: [{ n: 'Street fair', d: D(4), w: 'Main St' }, { n: 'Outdoor movie', d: D(11), w: 'Town park' }, { n: 'Craft market', d: D(18), w: 'Library' }] }));

  A('museums', 'out', 'Museums to Visit', 'image', '#4338ca', 'Free on the first Friday.',
    'Museums and galleries to visit, with free days noted.',
    'museums galleries visit list free days art science history',
    records({ key: 'museums', title: 'Museums to Visit', fields: [['n', 'Museum'], ['note', 'Free days or tips']], toggle: { k: 'done', on: 'Visited', note: 'Visited' }, count: '# museums, % visited', empty: 'Add a museum.',
      seed: [{ n: 'Art museum', note: 'Free first Friday' }, { n: 'Science centre', note: 'Go early, kids love it' }] }));

  A('gameschedule', 'out', 'Game Schedule', 'trophy', '#0e7490', 'Home game Sunday at 1.',
    'Your team’s upcoming games, home or away, and where to watch.',
    'game schedule sports team fixtures home away watch upcoming',
    records({ key: 'gameschedule', title: 'Game Schedule', fields: [['n', 'Opponent'], ['d', 'Date', 'date'], ['t', 'Time', 'time'], ['w', 'Home or away']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# games', empty: 'Add a game.',
      seed: [{ n: 'vs Tigers', d: D(3), t: '13:00', w: 'Home' }, { n: 'at Bears', d: D(10), t: '19:30', w: 'Away' }] }));

  A('breweries', 'out', 'Breweries and Wineries', 'star', '#b45309', 'Great patio, so-so beer.',
    'Breweries, wineries and bars you’ve been to, with ratings and favourites.',
    'breweries wineries bars rating favourite beer tasting visited',
    records({ key: 'breweries', title: 'Breweries and Wineries', fields: [['n', 'Place'], ['r', 'Stars (1-5)', 'stars'], ['f', 'Favourite']], sort: { k: 'r', desc: true }, right: 'r', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'River Brewing', r: 4, f: 'Hazy IPA' }, { n: 'Hillside Winery', r: 5, f: 'Rosé, great view' }] }));

  A('rainyday', 'out', 'Rainy Day Outings', 'umbrella', '#2f6fe4', 'Indoor pool, then hot chocolate.',
    'Places to go when it rains. Tap for one.',
    'rainy day outings indoor activities ideas kids weekend things to do',
    picker({ key: 'rainyday', title: 'Rainy Day Outings', sub: 'Indoors, out of the house.', button: 'Where should we go?', placeholder: 'Add a place', items: ['Library', 'Indoor pool', 'Bowling', 'Museum', 'Movie matinee', 'Climbing gym', 'Aquarium', 'Trampoline park', 'Café and board games', 'Mall walk'] }));

  A('freethings', 'out', 'Free Things to Do', 'heart', '#3f7d3a', 'Sunset at the lookout.',
    'Free outings near you. Tap for one when money’s tight.',
    'free things to do cheap outings ideas weekend no cost local',
    picker({ key: 'freethings', title: 'Free Things to Do', sub: 'Costs nothing. Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Hike a new trail', 'Picnic in the park', 'Free museum day', 'Library event', 'Watch the sunset', 'Bike ride', 'Window shopping', 'Free outdoor concert', 'Visit a farmers market', 'Geocaching'] }));

  A('dogparks', 'out', 'Dog Parks', 'dog', '#7c5a3a', 'Fenced, with a water fountain.',
    'Dog parks and walks near you, with notes on fences, water and small-dog areas.',
    'dog parks off leash fenced walks water small dog area local',
    records({ key: 'dogparks', title: 'Dog Parks', fields: [['n', 'Park'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Fenced? Water?']], sort: { k: 'r', desc: true }, right: 'r', count: '# parks', empty: 'Add a park.',
      seed: [{ n: 'Riverside dog park', r: 5, note: 'Fenced, water, small-dog area' }, { n: 'Woods trail', r: 4, note: 'Leash only' }] }));

  A('raceresults', 'out', 'Race Results', 'medal', '#d93f4c', '5K in 27:40, a personal best.',
    'Races you’ve run or ridden, with your times.',
    'race results 5k 10k half marathon times running finish personal best',
    records({ key: 'raceresults', title: 'Race Results', fields: [['n', 'Race'], ['d', 'Date', 'date'], ['k', 'Distance'], ['t', 'Time']], sort: { k: 'd', desc: true }, count: '# races', empty: 'Add a race.',
      seed: [{ n: 'Turkey Trot', d: D(-26), k: '5K', t: '27:40' }, { n: 'Spring 10K', d: D(-200), k: '10K', t: '58:12' }] }));

  A('gasprices', 'out', 'Gas Prices', 'car', '#ca8a04', 'The station on 5th is cheapest.',
    'Gas prices at stations you pass, so you know where to fill up.',
    'gas prices fuel stations cheapest compare per gallon fill up',
    records({ key: 'gasprices', title: 'Gas Prices', fields: [['n', 'Station'], ['p', 'Price per gallon', 'money'], ['d', 'Seen', 'date']], sort: { k: 'p' }, right: 'p', count: '# stations, cheapest first', empty: 'Add a station.',
      seed: [{ n: 'Station on 5th', p: 3.19, d: D(-1) }, { n: 'Highway exit', p: 3.49, d: D(-3) }] }));

  A('campsites', 'out', 'Campsites', 'tent', '#3f7d3a', 'Site 14: shade and lake view.',
    'Campsites you’ve stayed at or want to, with the best site numbers and notes.',
    'campsites camping sites rating best site number notes campground',
    records({ key: 'campsites', title: 'Campsites', fields: [['n', 'Campground'], ['s', 'Best site'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Notes']], sort: { k: 'r', desc: true }, right: 'r', count: '# campgrounds', empty: 'Add a campground.',
      seed: [{ n: 'Pine Lake', s: '14', r: 5, note: 'Shade, lake view, book early' }, { n: 'River Bend', s: '3', r: 3, note: 'Near the road' }] }));

  A('campfire', 'out', 'Campfire Food', 'flame', '#ea7a24', 'Foil-packet potatoes, 30 min.',
    'Easy food to cook over a campfire or on the grill at camp.',
    'campfire food recipes camping cooking foil packets smores hot dogs',
    ref({ title: 'Campfire Food', sub: 'Cook over coals, not flames.', sections: [
      ['Easy', [['S’mores', 'Graham cracker, chocolate, toasted marshmallow'], ['Hot dogs', 'On a stick, 5 min'], ['Foil-packet potatoes', 'Sliced, butter, salt, 25–30 min'], ['Banana boats', 'Split banana, chocolate chips, foil, 5 min'], ['Campfire pizza', 'Pie iron, bread, sauce, cheese'], ['Corn on the cob', 'In the husk, 15–20 min']]]] }));

  A('knots', 'out', 'Useful Knots', 'repeat', '#0e7490', 'Bowline: a loop that won’t slip.',
    'The handful of knots worth knowing, and what each is for.',
    'knots useful bowline clove hitch square knot taut line camping boating',
    ref({ title: 'Useful Knots', sub: 'Search a video for each to learn it.', sections: [
      ['Knots', [['Bowline', 'Fixed loop that won’t slip'], ['Clove hitch', 'Tie to a post, quick'], ['Square knot', 'Join two ends, e.g. bandages'], ['Taut-line hitch', 'Adjustable tent lines'], ['Two half hitches', 'Tie a rope to a ring'], ['Figure eight', 'Stopper at a rope end'], ['Trucker’s hitch', 'Strap loads down tight']]]] }));

  A('backpacking', 'out', 'Backpacking Checklist', 'mountain', '#3f7d3a', 'Overnight on the trail.',
    'What to pack for an overnight hike with a tent.',
    'backpacking checklist overnight hike tent gear packing list trail',
    checklist({ key: 'backpacking', title: 'Backpacking Checklist', sub: 'One or two nights.', sections: [
      ['Shelter and sleep', ['Tent', 'Sleeping bag', 'Sleeping pad']],
      ['Kitchen', ['Stove and fuel', 'Pot and spoon', 'Food and snacks', 'Water filter', 'Bear bag or canister']],
      ['Safety', ['Map and compass', 'Headlamp', 'First aid kit', 'Rain jacket', 'Sun protection', 'Knife', 'Fire starter']]] }));

  A('hiketime', 'out', 'Hike Time', 'footprints', '#7c5a3a', '8 miles with 2,000 ft: 4 hours.',
    'How long a hike will take, from the distance and the climb.',
    'hike time estimate naismith rule hiking duration elevation gain distance',
    calc('hiketime', 'Hike Time', 'About 2 mph, plus 1 hour per 2,000 ft climbed.',
      f('mi', 'Distance (miles)', 8) + f('ft', 'Climb (feet)', 2000) + f('sp', 'Pace', '', o([['2', 'Average'], ['1.5', 'Easy, with kids'], ['2.5', 'Fast']])),
      R('br', 'With breaks') + M('t', 'Moving time'),
      `function go() { const h = v('mi') / +$('sp').value + v('ft') / 2000; const fm = (x) => Math.floor(x) + ' h ' + Math.round((x % 1) * 60) + ' min'; put('t', fm(h)); put('br', fm(h * 1.2)); }`));

  A('paddling', 'out', 'Paddling Log', 'waves', '#0e7490', '6 miles on the river.',
    'Kayak, canoe and paddleboard trips: where, how far, and the conditions.',
    'paddling log kayak canoe paddleboard sup trips river lake miles',
    records({ key: 'paddling', title: 'Paddling Log', fields: [['n', 'Where'], ['d', 'Date', 'date'], ['mi', 'Miles', 'number', ' mi'], ['note', 'Conditions']], sort: { k: 'd', desc: true }, total: { k: 'mi', label: '# trips, $ miles' }, empty: 'Log a trip.',
      seed: [{ n: 'River run', d: D(-6), mi: 6, note: 'Calm' }, { n: 'Lake loop', d: D(-20), mi: 3, note: 'Windy' }] }));

  A('nightsky', 'out', 'Night Sky Guide', 'moon', '#4338ca', 'Find the Big Dipper first.',
    'Easy things to spot in the night sky with no telescope.',
    'night sky guide stargazing constellations planets big dipper north star',
    ref({ title: 'Night Sky Guide', sub: 'Give your eyes 20 minutes to adjust.', sections: [
      ['Easy to spot', [['Big Dipper', 'Seven bright stars, a ladle shape, to the north'], ['North Star', 'Follow the Dipper’s two end stars up'], ['Orion', 'Three stars in a row (the belt), winter'], ['Venus', 'Brightest “star” near sunrise or sunset'], ['Milky Way', 'Hazy band, summer, far from city lights'], ['Space station', 'Bright, steady, moves fast, no blinking']]]] }));

  A('meteors', 'out', 'Meteor Showers', 'sparkles', '#6550e8', 'Perseids peak around Aug 12.',
    'The big yearly meteor showers and when they peak.',
    'meteor showers dates peak perseids geminids shooting stars when',
    ref({ title: 'Meteor Showers', sub: 'Best after midnight, away from city lights.', sections: [
      ['Each year', [['Quadrantids', 'Peak about Jan 3'], ['Lyrids', 'Peak about Apr 22'], ['Eta Aquariids', 'Peak about May 6'], ['Perseids', 'Peak about Aug 12 · the big summer one'], ['Orionids', 'Peak about Oct 21'], ['Leonids', 'Peak about Nov 17'], ['Geminids', 'Peak about Dec 14 · the best of the year']]]] }));

  A('golfcourses', 'out', 'Golf Courses Played', 'flag', '#3f7d3a', 'Best round: 88 at Pine Hills.',
    'Golf courses you’ve played, your best score at each, and how you rated it.',
    'golf courses played list rating best score round',
    records({ key: 'golfcourses', title: 'Golf Courses Played', fields: [['n', 'Course'], ['b', 'Best score', 'number'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# courses', empty: 'Add a course.',
      seed: [{ n: 'Pine Hills', b: 88, r: 5 }, { n: 'City muni', b: 94, r: 3 }] }));

  A('stateparks', 'out', 'State Parks', 'leaf', '#0f8a7e', '7 parks visited.',
    'State and local parks you want to visit, ticked off as you go.',
    'state parks visit list local parks nature trails checklist',
    records({ key: 'stateparks', title: 'State Parks', fields: [['n', 'Park'], ['note', 'Known for']], toggle: { k: 'done', on: 'Visited', note: 'Visited' }, count: '# parks, % visited', empty: 'Add a park.',
      seed: [{ n: 'Falls State Park', note: 'Waterfall hike' }, { n: 'Dunes State Park', note: 'Beach' }] }));

  A('bikeroutes', 'out', 'Bike Routes', 'bike', '#2f6fe4', 'Rail trail: flat, 12 miles.',
    'Your favourite bike routes, with distance and what they’re like.',
    'bike routes cycling rides rail trail distance favourite loops',
    records({ key: 'bikeroutes', title: 'Bike Routes', fields: [['n', 'Route'], ['mi', 'Distance', 'number', ' mi'], ['note', 'Notes']], sort: { k: 'mi' }, count: '# routes', empty: 'Add a route.',
      seed: [{ n: 'Rail trail', mi: 12, note: 'Flat, gravel' }, { n: 'Lake loop', mi: 20, note: 'One big hill' }] }));

  A('icecream', 'out', 'Ice Cream Stops', 'heart', '#c2417a', 'Get the mint chip at Scoops.',
    'Ice cream and treat spots, with your favourite flavour at each.',
    'ice cream shops favourite flavour dessert spots treats local',
    records({ key: 'icecream', title: 'Ice Cream Stops', fields: [['n', 'Place'], ['f', 'Get the…'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# places', empty: 'Add a place.',
      seed: [{ n: 'Scoops', f: 'Mint chip', r: 5 }, { n: 'Farm stand', f: 'Soft serve twist', r: 4 }] }));

  A('trailstotry', 'out', 'Trails to Try', 'map', '#3f7d3a', 'Ridge trail, 5 miles, hard.',
    'Hiking trails you want to try, with distance and difficulty.',
    'trails to try hiking wishlist distance difficulty new hikes',
    records({ key: 'trailstotry', title: 'Trails to Try', fields: [['n', 'Trail'], ['mi', 'Miles', 'number', ' mi'], ['h', 'Easy, moderate or hard']], toggle: { k: 'done', on: 'Hiked', note: 'Hiked' }, count: '# trails, % hiked', empty: 'Add a trail.',
      seed: [{ n: 'Ridge trail', mi: 5, h: 'Hard' }, { n: 'Waterfall loop', mi: 2.5, h: 'Easy' }] }));

  A('swimspots', 'out', 'Swimming Spots', 'waves', '#0e7490', 'Lifeguard until 6.',
    'Pools, lakes and beaches to swim at, with hours and notes.',
    'swimming spots pools lakes beaches hours lifeguard local',
    records({ key: 'swimspots', title: 'Swimming Spots', fields: [['n', 'Place'], ['note', 'Hours, lifeguard, cost']], sort: { k: 'n' }, count: '# spots', empty: 'Add a spot.',
      seed: [{ n: 'Town pool', note: 'Open 11–7, $5' }, { n: 'Pine Lake beach', note: 'Lifeguard till 6' }] }));

  A('holidaylights', 'out', 'Holiday Lights Tour', 'sparkles', '#d93f4c', 'The house on Elm syncs to music.',
    'The best holiday light displays near you, for a drive-by tour.',
    'holiday lights tour christmas displays houses drive by route',
    records({ key: 'holidaylights', title: 'Holiday Lights Tour', fields: [['n', 'Address or street'], ['note', 'What’s special']], toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# stops, % seen', empty: 'Add a display.',
      seed: [{ n: '45 Elm St', note: 'Synced to music, tune to 88.1' }, { n: 'Candy Cane Lane', note: 'Whole street' }] }));

  A('whattowear', 'out', 'What to Wear Outside', 'thermometer', '#ca8a04', '45°F: a warm jacket.',
    'What to wear for the temperature, for kids and grown-ups.',
    'what to wear weather temperature jacket coat layers kids outside',
    ref({ title: 'What to Wear Outside', sub: 'Add a layer for wind or rain.', sections: [
      ['Temperature', [['Above 75°F / 24°C', 'Shorts, t-shirt, sun hat'], ['65–75°F', 'T-shirt, light layer'], ['55–65°F', 'Long sleeves, light jacket'], ['45–55°F', 'Warm jacket'], ['32–45°F', 'Winter coat, hat'], ['Below 32°F / 0°C', 'Coat, hat, gloves, scarf, boots']]]] }));

  return list;
}
