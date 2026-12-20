// Shelf, part thirty-nine: out and about (outdoors, weather and water).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M } from './kit.js';

export function shelf39(doc) {
  const { list, L, N, G, C, P, K } = kit(doc, 'out');

  C('sledding', 'Sledding Day', 'thermometer', Z.t, 'Snow pants, dry socks, cocoa.', 'What to bring for a day of sledding with the kids.',
    'Dry spare clothes are the secret.', [['Wear', ['Waterproof snow pants', 'Warm coat', 'Hat', 'Waterproof gloves', 'Boots', 'Wool socks']], ['Bring', ['Sleds', 'Spare dry socks and gloves', 'Hot cocoa in a flask', 'Snacks', 'Towel for the car', 'Helmet for little ones']]]);
  C('winterhike', 'Winter Hike Gear', 'mountain', Z.b, 'Microspikes and a thermos.', 'Extra gear for hiking in snow and cold.',
    'Start early; days are short.', [['Wear', ['Base layer (no cotton)', 'Fleece', 'Waterproof shell', 'Warm hat', 'Gloves plus spares', 'Waterproof boots', 'Gaiters']], ['Pack', ['Microspikes or snowshoes', 'Headlamp', 'Thermos', 'High-energy snacks', 'Map, phone kept warm', 'Emergency blanket']]]);
  C('bikeride', 'Bike Ride Kit', 'bike', Z.g, 'Spare tube, pump, multitool.', 'What to carry on a longer bike ride.',
    'Check tyres and brakes before you go.', [['Repair', ['Spare tube', 'Tyre levers', 'Mini pump or CO₂', 'Multitool', 'Patch kit']], ['You', ['Helmet', 'Water bottles', 'Snacks', 'Phone', 'ID and card', 'Lights', 'Sunscreen']]]);
  C('huntingtrip', 'Hunting Trip', 'target', Z.am, 'Licence, tags, blaze orange.', 'Checklist for a hunting trip.',
    'Check local seasons and rules.', [['Legal', ['Hunting licence', 'Tags', 'Hunter safety card', 'Landowner permission']], ['Gear', ['Blaze orange', 'Layers', 'Boots', 'Knife', 'Rope and gloves', 'Headlamp', 'First aid kit', 'Map and GPS']], ['Safety', ['Tell someone where you’ll be', 'Check weather']]]);
  C('snorkel', 'Snorkel Trip', 'waves', Z.te, 'Reef-safe sunscreen, rash guard.', 'What to bring for snorkelling.',
    'Never snorkel alone.', [['Gear', ['Mask that fits', 'Snorkel', 'Fins', 'Rash guard', 'Reef-safe sunscreen', 'Anti-fog spray']], ['Bag', ['Towel', 'Water', 'Waterproof phone pouch', 'Snacks', 'Dry clothes']], ['Safety', ['Check currents', 'Swim with a buddy', 'Don’t touch coral']]]);
  C('lakeday', 'Lake Day', 'sun', Z.b, 'Life jackets, cooler, shade.', 'Packing list for a day at the lake.',
    'Get there early for a good spot.', [['Water', ['Swimsuits', 'Life jackets for kids', 'Water shoes', 'Floats', 'Towels']], ['Shore', ['Cooler with drinks', 'Lunch', 'Sunscreen', 'Shade or umbrella', 'Chairs', 'Bin bag']]]);
  C('tacklebox', 'Tackle Box', 'target', Z.t, 'Hooks, sinkers, bobbers.', 'What to keep in a basic fishing tackle box.',
    'Restock after each season.', [['Basics', ['Hooks in a few sizes', 'Sinkers', 'Bobbers', 'Swivels', 'Spare line']], ['Lures', ['Soft plastic worms', 'Spinners', 'Crankbaits', 'Spoons']], ['Tools', ['Pliers', 'Line clippers', 'Fishing licence copy', 'Measuring tape', 'First aid kit']]]);

  G('leavenotrace', 'Leave No Trace', 'leaf', Z.g, 'Pack it in, pack it out.', 'The 7 principles for looking after the outdoors.',
    'Leave it better than you found it.', [['Principles', [['Plan ahead', 'Know the rules and weather'], ['Stay on trails', 'Camp on durable ground'], ['Pack it out', 'All rubbish, food scraps too'], ['Leave what you find', 'Rocks, plants, artefacts'], ['Campfires', 'Use fire rings, keep small, put out cold'], ['Wildlife', 'Watch from far; never feed'], ['Others', 'Keep noise down, yield on trails']]]]);
  G('trailblazes', 'Trail Blazes', 'map-pin', Z.o, 'Two blazes stacked: a turn.', 'What the paint marks on trees mean.',
    'Common in the US; check the park map.', [['Marks', [['One blaze', 'Keep going straight'], ['Two blazes stacked', 'Turn coming up'], ['Top blaze offset right', 'Turn right'], ['Top blaze offset left', 'Turn left'], ['Three in a triangle', 'Start or end of a trail']]],
      ['Other markers', [['Cairns', 'Piles of rocks above tree line'], ['Posts', 'Numbered junctions on maps']]]]);
  G('wildlife', 'Wildlife Encounters', 'paw-print', Z.br, 'Black bear: stand tall, back away.', 'What to do if you meet bears, snakes and other wild animals.',
    'Give animals space. Never run from a predator.', [['Bears', [['Black bear', 'Stand tall, make noise, back away slowly; fight back if attacked'], ['Grizzly', 'Stay calm, back away; if attacked, play dead'], ['Camp', 'Store food in bear boxes or hang it']]],
      ['Others', [['Mountain lion', 'Make yourself big, don’t run, fight back'], ['Snake', 'Step back slowly; give it room'], ['Snake bite', 'Stay calm, keep still, call for help'], ['Moose', 'Run and get behind something big'], ['Coyote', 'Be loud, wave arms']]]]);
  G('poisonplants', 'Poison Plants', 'leaf', Z.r, 'Leaves of three, let it be.', 'How to spot poison ivy, oak and sumac, and what to do after touching them.',
    'Wash within 30 minutes.', [['Spot them', [['Poison ivy', 'Three leaves, shiny, middle leaf on a longer stem'], ['Poison oak', 'Three lobed leaves, like oak'], ['Poison sumac', '7 to 13 leaflets, red stems, wet ground']]],
      ['If you touch it', [['Wash', 'Soap and cool water within 30 minutes'], ['Clothes', 'Wash separately; oil lasts on gear'], ['Rash', 'Calamine, hydrocortisone, cool compresses'], ['See a doctor', 'Rash on face, eyes or large areas']]]]);
  G('coldsafety', 'Cold Safety', 'thermometer', Z.t, 'Shivering and fumbling: get warm now.', 'Signs of hypothermia and frostbite, and what to do.',
    'Wet plus wind is the danger.', [['Hypothermia', [['Signs', 'Shivering, slurred speech, clumsy, confused'], ['Do', 'Get out of wind, remove wet clothes, warm the core, warm drinks'], ['Severe', 'Shivering stops: call emergency services']]],
      ['Frostbite', [['Signs', 'Numb, white or grey skin, hard'], ['Do', 'Warm water (not hot), don’t rub'], ['Don’t', 'Rewarm if it could freeze again']]]]);
  G('treatwater', 'Treating Water Outdoors', 'droplet', Z.b, 'Boil 1 minute.', 'Ways to make stream and lake water safe to drink.',
    'Clear water can still make you ill.', [['Methods', [['Boil', '1 minute (3 above 6,500 ft)'], ['Filter', 'Squeeze or pump filter, 0.2 micron or better'], ['Tablets', 'Chlorine dioxide, wait 30 min to 4 h'], ['UV pen', 'Clear water only, stir 90 seconds']]],
      ['Tips', [['Cloudy water', 'Let settle or pre-filter through cloth'], ['Collect', 'From moving water, upstream of camps']]]]);
  G('mapcompass', 'Map and Compass', 'compass', Z.k, 'Red in the shed.', 'Basic map and compass skills for hikers.',
    'Practise before you need it.', [['Compass', [['Red needle', 'Points to magnetic north'], ['Red in the shed', 'Turn the dial so the needle sits in the outline arrow'], ['Bearing', 'Point the direction arrow at your target, read the dial']]],
      ['Map', [['Contour lines', 'Close together = steep'], ['Orient the map', 'Line up map north with the compass'], ['Declination', 'Adjust for the gap between true and magnetic north']]],
      ['Tricks', [['Daylight left', 'Each finger between sun and horizon ≈ 15 minutes'], ['Handrails', 'Follow streams or ridges']]]]);
  G('clouds', 'Reading the Clouds', 'cloud-sun', Z.b, 'Towering clouds: storms by afternoon.', 'What different clouds say about the weather coming.',
    'Clouds are a free forecast.', [['Clouds', [['Cumulus', 'Puffy, fair weather'], ['Cumulonimbus', 'Tall towers: thunderstorms'], ['Stratus', 'Grey blanket, drizzle'], ['Cirrus', 'Wispy, high: change in a day or two'], ['Altocumulus', 'Mid-level puffs on a warm humid morning: storms later'], ['Nimbostratus', 'Thick grey: steady rain']]],
      ['Signs', [['Ring around the moon', 'Rain within a day'], ['Red sky at morning', 'Weather may turn']]]]);
  G('windscale', 'Wind Scale', 'cloud-sun', Z.te, '20 mph: small branches move.', 'The Beaufort wind scale: what each wind speed looks like.',
    'Judge the wind by what you see.', [['Scale', [['0, calm', 'Under 1 mph; smoke goes straight up'], ['2, light breeze', '4 to 7 mph; leaves rustle'], ['4, moderate', '13 to 18 mph; dust, small branches move'], ['5, fresh', '19 to 24 mph; small trees sway'], ['6, strong', '25 to 31 mph; umbrellas hard to use'], ['7, near gale', '32 to 38 mph; hard to walk'], ['8, gale', '39 to 46 mph; twigs break'], ['10, storm', '55 to 63 mph; trees uprooted']]]]);
  G('tides', 'Tides', 'waves', Z.b, 'Two highs and two lows a day.', 'How tides work and what to watch for at the coast.',
    'Check a local tide table before walking out.', [['Basics', [['Cycle', 'About 6 hours from high to low'], ['Each day', 'Usually 2 highs and 2 lows, about 50 min later each day'], ['Spring tides', 'Bigger range at full and new moon'], ['Neap tides', 'Smaller range at half moons']]],
      ['Safety', [['Tide pools', 'Best at low tide, go back as it turns'], ['Sandbars', 'Can be cut off fast'], ['Rule of twelfths', '1/12, 2/12, 3/12, 3/12, 2/12, 1/12 of the change each hour']]]]);
  G('beachsafety', 'Beach Safety', 'umbrella', Z.r, 'Rip current? Swim parallel to shore.', 'Rip currents, flag colours and staying safe at the beach.',
    'Swim near a lifeguard.', [['Rip currents', [['Spot it', 'Calm gap in breaking waves, murky water'], ['Caught', 'Don’t fight it. Swim parallel to shore, then in'], ['Can’t escape', 'Float, wave, shout']]],
      ['Flags', [['Green', 'Calm'], ['Yellow', 'Moderate surf, take care'], ['Red', 'High hazard'], ['Double red', 'Water closed'], ['Purple', 'Jellyfish or dangerous sea life']]]]);
  G('boating', 'Boating Basics', 'waves', Z.i, 'Pass port to port.', 'Basic rules and safety for small boats.',
    'Life jackets for everyone.', [['Words', [['Port', 'Left, facing forward'], ['Starboard', 'Right'], ['Bow', 'Front'], ['Stern', 'Back']]],
      ['Rules', [['Head on', 'Both turn right, pass port to port'], ['Crossing', 'Boat on your right has right of way'], ['Overtaking', 'The boat being passed holds course'], ['Sail', 'Usually has right of way over power']]],
      ['Safety', [['Before', 'Tell someone your plan, check weather'], ['Carry', 'Life jackets, whistle, light, fire extinguisher']]]]);
  G('wetsuit', 'Wetsuit Guide', 'waves', Z.k, '60°F water: 4/3 mm.', 'What wetsuit thickness to wear for the water temperature.',
    'Numbers are torso / limbs thickness in mm.', [['Water temp', [['Over 72°F (22°C)', 'Rash guard or 0.5 mm top'], ['65 to 72°F', '2 mm shorty or 3/2 spring suit'], ['58 to 65°F', '3/2 full suit'], ['52 to 58°F', '4/3 full suit, maybe boots'], ['45 to 52°F', '5/4 with boots and hood'], ['Under 45°F', '6/5 with boots, gloves, hood']]]]);
  G('sleepingbag', 'Sleeping Bag Ratings', 'moon', Z.v, 'Rated 30°F? Comfortable near 40°F.', 'How sleeping bag temperature ratings work.',
    'Pick a bag rated 10°F below the coldest night.', [['Ratings', [['Comfort', 'A cold sleeper is comfortable'], ['Limit', 'A warm sleeper is OK curled up'], ['Extreme', 'Survival only']]],
      ['Seasons', [['Summer', '35°F and up'], ['3-season', '15 to 35°F'], ['Winter', '15°F and below']]], ['Warmer', [['Pad', 'A good sleeping pad matters as much'], ['Liner', 'Adds 5 to 15°F'], ['Hat', 'Sleep in a warm hat']]]]);
  G('trailratings', 'Trail Ratings', 'mountain', Z.g, '5 miles, 1,500 ft gain: moderate.', 'How hard a hike is, from distance and climb.',
    'A rough guide; terrain and heat matter too.', [['Difficulty', [['Easy', 'Under 3 miles, under 500 ft gain'], ['Moderate', '3 to 6 miles, 500 to 1,500 ft gain'], ['Hard', '6 to 10 miles, 1,500 to 3,000 ft gain'], ['Very hard', 'Over 10 miles or over 3,000 ft gain']]],
      ['Time', [['Naismith’s rule', '1 hour per 3 miles, plus 1 hour per 2,000 ft climbed']]]]);

  L('geocaches', 'Geocaches Found', 'map-pin', Z.g, '42 found.', 'Geocaches you’ve found, where and when.',
    [['n', 'Cache name'], ['d', 'Found', 'date'], ['w', 'Where']], { sort: { k: 'd', desc: true }, count: '# caches found', seed: [{ n: 'Old Oak Hideaway', d: D(-9), w: 'Riverside Park' }] });
  L('discgolf', 'Disc Golf Rounds', 'target', Z.o, '−2 at Hillside.', 'Disc golf rounds, courses and scores.',
    [['c', 'Course'], ['d', 'Date', 'date'], ['s', 'Score vs par', 'number']], { sort: { k: 'd', desc: true }, right: 's', count: '# rounds', seed: [{ c: 'Hillside', d: D(-4), s: -2 }, { c: 'Lakeview', d: D(-11), s: 3 }] });
  L('permits', 'Licences and Permits', 'file-text', Z.br, 'Fishing licence ends March 31.', 'Fishing and hunting licences, park passes and permits, and when they expire.',
    [['n', 'Licence or pass'], ['d', 'Expires', 'date'], ['no', 'Number']], { sort: { k: 'd' }, dueIn: 'd', count: '# permits', seed: [{ n: 'Fishing licence', d: D(100), no: '' }, { n: 'State park pass', d: D(200), no: '' }] });
  L('peaks', 'Peaks Climbed', 'mountain', Z.k, '12 summits, highest 14,115 ft.', 'Mountains and summits you’ve reached.',
    [['n', 'Peak'], ['d', 'Date', 'date'], ['h', 'Height', 'number', ' ft']], { sort: { k: 'd', desc: true }, right: 'h', count: '# peaks', seed: [{ n: 'Mount Washington', d: D(-200), h: 6288 }] });
  L('weatherdiary', 'Weather Diary', 'cloud-sun', Z.b, 'First frost: October 18.', 'Notable weather: first frost, big storms, first snow, hottest day.',
    [['n', 'What happened'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, count: '# entries', seed: [{ n: 'First frost', d: D(-60) }, { n: 'First snow', d: D(-20) }] });
  L('outdoorgear', 'Outdoor Gear', 'tent', Z.am, 'Tent: garage shelf, 4 lb.', 'Your camping and hiking gear, where it’s stored and what it weighs.',
    [['n', 'Item'], ['w', 'Where it is'], ['lb', 'Weight', 'number', ' lb']], { sort: { k: 'n' }, right: 'lb', count: '# items', seed: [{ n: 'Tent (2-person)', w: 'Garage shelf', lb: 4 }, { n: 'Sleeping bag', w: 'Closet', lb: 2.5 }] });

  N('raingauge', 'Rain Gauge', 'droplets', Z.b, '0.8 in yesterday.', 'Log rainfall from your rain gauge.',
    { placeholder: 'Inches', unit: 'in', latest: 'Latest rain', note: 'Note', days: 30 });

  P('outsideideas', 'Things to Do Outside', 'sun', Z.g, 'Go for a sunrise walk.', 'Ideas to get outside, for any season.',
    'Get some fresh air.', 'Pick one', ['A sunrise walk', 'A picnic in a new park', 'Fly a kite', 'Bike to get coffee', 'A short hike', 'Pick berries or apples', 'A swim', 'Look for birds', 'Stargaze from the yard', 'Throw a frisbee'], 'Add an idea');

  K('packweight', 'Pack Weight', 'tent', Z.am, '30 lb: 17% of body weight.', 'Is your backpack too heavy? Aim for under 20% of body weight.',
    '', f('b', 'Your weight (lb)', 175) + f('p', 'Pack weight (lb)', 30),
    R('mx', 'Suggested max') + M('pc', 'Share of body weight'), `function go() { put('pc', v('b') ? num(v('p') / v('b') * 100) + '%' : '–'); put('mx', num(v('b') * 0.2, 0) + ' lb'); }`);
  K('hikewater', 'Water for a Hike', 'droplet', Z.b, '4 hours, hot: 3 litres.', 'How much water to carry for a hike.',
    'About ½ litre an hour; more in heat.', f('h', 'Hours', 4) + f('t', 'Weather', '0.5', o([['0.5', 'Mild'], ['0.75', 'Hot'], ['1', 'Very hot or steep']])),
    R('oz', 'Ounces') + M('l', 'Litres'), `function go() { const l = v('h') * +$('t').value; put('l', num(l)); put('oz', num(l * 33.8, 0)); }`);
  K('skilength', 'Ski Length', 'mountain', Z.t, '5′10″ intermediate: 170 cm.', 'What length skis to get for your height and level.',
    '', f('h', 'Height (in)', 70) + f('l', 'Level', '0', o([['-12', 'Beginner'], ['-5', 'Intermediate'], ['0', 'Advanced'], ['5', 'Expert / powder']])),
    M('s', 'Ski length'), `function go() { const c = v('h') * 2.54 + +$('l').value - 5; put('s', num(c - 3, 0) + ' to ' + num(c + 3, 0) + ' cm'); }`);
  K('snowboard', 'Snowboard Size', 'mountain', Z.v, '5′10″, 170 lb: 157 cm.', 'What length snowboard fits your height and weight.',
    '', f('h', 'Height (in)', 70) + f('w', 'Weight (lb)', 170) + f('s', 'Style', '0', o([['-3', 'Park / beginner'], ['0', 'All-mountain'], ['4', 'Powder']])),
    M('l', 'Board length'), `function go() { const l = v('h') * 2.54 * 0.88 + (v('w') - 160) * 0.1 + +$('s').value; put('l', num(l - 2, 0) + ' to ' + num(l + 2, 0) + ' cm'); }`);

  return list;
}
