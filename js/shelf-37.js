// Shelf, part thirty-seven: out and about (cars, bikes and getting around).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M } from './kit.js';

export function shelf37(doc) {
  const { list, L, N, G, C, K } = kit(doc, 'out');

  L('commutetimes', 'Commute Times', 'car', Z.b, '34 min average this week.', 'How long your commute takes each day, and by which route.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['r', 'Route or mode']], { sort: { k: 'd', desc: true }, right: 'm', count: '# trips logged', seed: [{ d: D(-1), m: 32, r: 'Highway' }, { d: D(-2), m: 41, r: 'Highway, rain' }, { d: D(-3), m: 29, r: 'Back roads' }] });
  L('carproblems', 'Car Problems', 'wrench', Z.r, 'Squeak when braking, since May.', 'Noises and problems with the car, so you can tell the mechanic exactly.',
    [['n', 'Problem'], ['d', 'Noticed', 'date'], ['w', 'When it happens']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Fixed', note: 'Fixed' }, seed: [{ n: 'Squeal when braking', d: D(-12), w: 'Cold mornings' }] });
  L('bikecommute', 'Bike Commute Log', 'bike', Z.g, '86 miles this month.', 'Rides to work or school, with distance and weather.',
    [['d', 'Date', 'date'], ['m', 'Miles', 'number', ' mi'], ['w', 'Weather']], { sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# rides' }, seed: [{ d: D(-1), m: 6.2, w: 'Sunny' }, { d: D(-2), m: 6.2, w: 'Windy' }] });
  L('transitcards', 'Transit Cards', 'train-front', Z.i, 'Metro card: $14.50 left.', 'Bus and train cards, what’s left on each and when passes run out.',
    [['n', 'Card'], ['a', 'Balance', 'money'], ['d', 'Pass ends', 'date']], { right: 'a', dueIn: 'd', count: '# cards', seed: [{ n: 'Metro card', a: 14.5, d: '' }] });

  N('odometer', 'Odometer', 'gauge', Z.k, '48,210 miles.', 'Log the odometer now and then to see how much you drive.',
    { placeholder: 'Miles', unit: 'mi', note: 'Note', latest: 'Latest reading', days: 30 });

  G('roadsigns', 'Road Signs', 'map', Z.y, 'Yellow diamond: warning.', 'What road sign shapes and colours mean.',
    'Shape and colour tell you before you can read it.', [['Shapes', [['Octagon', 'Stop'], ['Triangle, point down', 'Yield'], ['Diamond', 'Warning ahead'], ['Circle', 'Railroad crossing ahead'], ['Pentagon', 'School zone'], ['Rectangle', 'Rules (speed limits) or guidance']]],
      ['Colours', [['Red', 'Stop, yield, do not enter'], ['Yellow', 'General warning'], ['Orange', 'Road work'], ['Green', 'Directions'], ['Blue', 'Services (gas, food)'], ['Brown', 'Parks and sights'], ['Fluorescent yellow-green', 'School, pedestrians, bikes']]]]);
  G('carservice', 'Car Service Intervals', 'wrench', Z.k, 'Oil every 5,000 to 7,500 mi.', 'Rough guide to how often car parts need service. Your owner’s manual comes first.',
    'Typical intervals for a modern car.', [['Often', [['Oil and filter', '5,000 to 7,500 mi (synthetic up to 10,000)'], ['Tyre rotation', 'Every 5,000 to 7,500 mi'], ['Wiper blades', 'Every 6 to 12 months'], ['Tyre pressure', 'Monthly']]],
      ['Every few years', [['Air filter', '15,000 to 30,000 mi'], ['Cabin air filter', '15,000 to 25,000 mi'], ['Brake pads', '30,000 to 70,000 mi'], ['Battery', '3 to 5 years'], ['Brake fluid', 'Every 2 to 3 years'], ['Coolant', '30,000 to 100,000 mi']]],
      ['Big jobs', [['Spark plugs', '60,000 to 100,000 mi'], ['Timing belt', '60,000 to 100,000 mi'], ['Transmission fluid', '30,000 to 100,000 mi']]]]);
  G('winterdriving', 'Winter Driving', 'thermometer', Z.t, 'Skidding? Steer where you want to go.', 'Tips for snow and ice, and what to do in a skid.',
    'Slow down and leave triple the space.', [['Driving', [['Speed', 'Slower than you think; bridges freeze first'], ['Space', '8 to 10 seconds behind the car ahead'], ['Brakes', 'Gentle; with ABS press firmly and hold'], ['Hills', 'Build speed before, don’t stop going up']]],
      ['Skids', [['Rear slides', 'Ease off the gas, steer where you want to go'], ['Front slides', 'Ease off, wait for grip, then steer']]],
      ['Car', [['Before', 'Clear all snow, including the roof'], ['Kit', 'Scraper, blanket, shovel, sand, snacks']]]]);
  G('treadcheck', 'Tire Tread Check', 'gauge', Z.k, 'Penny test: see Lincoln’s head? Replace.', 'How to check if your tyres are worn out.',
    'Check every month, in a few spots on each tyre.', [['Tests', [['Penny test', 'Lincoln’s head down. See the top of his head? Under 2/32": replace.'], ['Quarter test', 'Washington’s head down. See the top? Under 4/32": plan to replace.'], ['Wear bars', 'Flat rubber bars level with the tread: replace']]],
      ['Uneven wear', [['Both edges', 'Under-inflated'], ['Centre', 'Over-inflated'], ['One edge', 'Alignment problem'], ['Cupping', 'Worn suspension']]]]);
  G('carfluids', 'Car Fluids', 'droplet', Z.b, 'Coolant: check when cold.', 'The fluids to check under the bonnet and what colour they should be.',
    'Park on level ground. Engine off.', [['Fluids', [['Engine oil', 'Dipstick, between the marks; amber to brown'], ['Coolant', 'Reservoir, check cold; green, orange or pink'], ['Brake fluid', 'Reservoir; clear to light yellow'], ['Washer fluid', 'Top up any time; blue'], ['Power steering', 'Reservoir; red or clear'], ['Transmission', 'Some cars have a dipstick; red']]],
      ['Leaks under the car', [['Brown or black', 'Oil'], ['Green or orange', 'Coolant'], ['Red', 'Transmission or steering'], ['Clear water', 'AC: normal']]]]);
  G('parkingrules', 'Parking Rules', 'map-pin', Z.r, '15 feet from a fire hydrant.', 'Common US parking rules. Local signs and laws come first.',
    'Typical distances; check your state.', [['Don’t park within', [['Fire hydrant', '15 feet'], ['Crosswalk', '20 feet'], ['Stop sign', '30 feet'], ['Railroad crossing', '50 feet'], ['Fire station driveway', '20 feet on the same side']]],
      ['Hills', [['Downhill', 'Wheels toward the curb'], ['Uphill with curb', 'Wheels away from the curb'], ['No curb', 'Wheels toward the road edge']]],
      ['Curb colours', [['Red', 'No stopping'], ['Yellow', 'Loading only'], ['White', 'Passenger drop-off'], ['Blue', 'Disabled permit']]]]);
  G('rightofway', 'Right of Way', 'compass', Z.b, '4-way stop: first to stop goes first.', 'Who goes first at stops, junctions and roundabouts.',
    'When in doubt, let the other car go.', [['Junctions', [['4-way stop', 'First to stop goes first; tie: car on the right'], ['Uncontrolled', 'Yield to the car on the right'], ['Turning left', 'Yield to oncoming traffic'], ['T-junction', 'The road that ends yields']]],
      ['Others', [['Roundabout', 'Yield to cars already in it'], ['Pedestrians', 'In a crosswalk, always yield'], ['Emergency vehicles', 'Pull right and stop'], ['School bus', 'Red lights flashing: stop both ways (unless divided road)']]]]);
  G('handsignals', 'Bike Hand Signals', 'bike', Z.g, 'Left arm straight out: turning left.', 'Hand signals for riding a bike on the road.',
    'Signal early, then both hands back on the bars.', [['Signals', [['Left turn', 'Left arm straight out'], ['Right turn', 'Right arm straight out (or left arm up at 90°)'], ['Slowing or stopping', 'Left arm down, palm back'], ['Hazard on the road', 'Point down at it']]],
      ['Riding', [['Position', 'With traffic, a door’s width from parked cars'], ['Lights', 'White front, red back after dark'], ['Eye contact', 'With drivers at junctions']]]]);

  C('drivingtest', 'Driving Test Day', 'car', Z.i, 'Permit, insurance, mirrors set.', 'What to bring and check before a driving test.',
    'Arrive early. Breathe.', [['Bring', ['Learner’s permit', 'Proof of insurance', 'Registration', 'Glasses if you need them', 'Fee']], ['Car check', ['Brake lights work', 'Signals work', 'Horn works', 'Tyres look good', 'Clean windscreen']], ['On the test', ['Adjust seat and mirrors', 'Seatbelt first', 'Check mirrors often', 'Full stops', 'Signal every turn']]]);
  C('motorcycle', 'Motorcycle Pre-Ride Check', 'bike', Z.k, 'T-CLOCS before you ride.', 'The quick check before riding a motorcycle (T-CLOCS).',
    'Tyres, controls, lights, oil, chassis, stand.', [['Check', ['Tyres: pressure and tread', 'Controls: levers, throttle, cables', 'Lights: headlight, brake, signals', 'Oil and fluids', 'Chassis: chain, suspension', 'Stand: kickstand springs back']], ['Gear', ['Helmet', 'Jacket', 'Gloves', 'Boots', 'Eye protection']]]);
  C('rvtrip', 'RV Trip Checklist', 'car', Z.am, 'Hoses, chocks, levelling blocks.', 'What to pack and check before an RV or camper trip.',
    'Check before you pull out.', [['Gear', ['Fresh water hose', 'Sewer hose and gloves', 'Power adapter', 'Levelling blocks', 'Wheel chocks', 'Toolkit']], ['Before driving', ['Steps up', 'Awning in', 'Fridge doors latched', 'Antenna down', 'Propane off', 'Tyre pressure']], ['Arrival', ['Level the rig', 'Chock wheels', 'Hook up power, water, sewer']]]);
  C('towing', 'Towing a Trailer', 'car', Z.br, 'Chains crossed, lights tested.', 'Checks before towing a trailer, boat or camper.',
    'Walk around before every trip.', [['Hitch', ['Ball size matches coupler', 'Coupler latched and pinned', 'Safety chains crossed under the tongue', 'Breakaway cable attached']], ['Lights and tyres', ['Brake lights', 'Turn signals', 'Trailer tyre pressure', 'Wheel bearings']], ['Driving', ['Wider turns', 'Double the stopping distance', 'Slow on hills']]]);
  C('carcleaning', 'Car Cleaning', 'sparkles', Z.te, 'Inside and out in an hour.', 'Clean a car inside and out, step by step.',
    'Inside first, then outside.', [['Inside', ['Remove rubbish and loose things', 'Shake out floor mats', 'Vacuum seats and floor', 'Wipe dash and console', 'Clean inside windows', 'Wipe door pockets and cup holders']], ['Outside', ['Rinse', 'Wash top to bottom', 'Wheels and tyres', 'Dry with microfibre', 'Windows', 'Wax every few months']]]);
  C('longdrive', 'Before a Long Drive', 'map', Z.o, 'Tyres, oil, wipers, snacks.', 'Car checks and things to pack before a road trip.',
    'The day before you leave.', [['Car', ['Tyre pressure, including spare', 'Oil level', 'Washer fluid', 'Wipers', 'Lights', 'Fill up the tank']], ['Pack', ['Phone mount and charger', 'Offline maps', 'Water and snacks', 'Sunglasses', 'First aid kit', 'Licence and registration']]]);
  C('sellcar', 'Selling Your Car', 'tag', Z.g, 'Title, records, clean car.', 'Steps to sell a car privately.',
    'Be safe: meet in public, get paid before handing over keys.', [['Get ready', ['Find the title', 'Gather service records', 'Look up the value', 'Clean inside and out', 'Fix small things', 'Take good photos']], ['Selling', ['Write the listing', 'Meet in a public place', 'Ride along on test drives', 'Take cash or a cashier’s cheque']], ['After', ['Sign over the title', 'Bill of sale', 'Remove plates (if your state requires)', 'Cancel insurance', 'Notify the DMV']]]);
  C('breakdown', 'Car Breakdown', 'bell', Z.r, 'Hazards on, get off the road.', 'What to do if your car breaks down.',
    'Safety first, car second.', [['Right away', ['Hazard lights on', 'Pull as far off the road as you can', 'Get out on the side away from traffic', 'Stand behind a barrier if there is one']], ['Then', ['Call roadside help', 'Put out a warning triangle', 'Share your location', 'Stay away from the car if on a highway']]]);
  C('inspection', 'Car Inspection Prep', 'list-checks', Z.b, 'Bulbs, wipers, horn, check engine light.', 'Quick checks before a state safety or emissions inspection.',
    'Fix small things first so you pass.', [['Check', ['All lights and bulbs', 'Horn', 'Wipers and washer fluid', 'Tyre tread', 'No check-engine light', 'Windscreen cracks', 'Seatbelts', 'Mirrors']], ['Bring', ['Registration', 'Insurance card', 'Fee']]]);

  K('evvsgas', 'Electric vs Gas Car', 'zap', Z.g, 'EV saves $1,100 a year on fuel.', 'Compare fuel costs of an electric and a petrol car.',
    '', f('m', 'Miles a year', 12000) + f('mpg', 'Gas car MPG', 30) + f('g', 'Gas price ($/gal)', 3.4) + f('e', 'EV miles per kWh', 3.5) + f('r', 'Power price ($/kWh)', 0.16, undefined, true),
    R('gc', 'Gas car a year') + R('ec', 'EV a year') + M('s', 'EV saves'), `function go() { const gc = v('mpg') ? v('m') / v('mpg') * v('g') : 0, ec = v('e') ? v('m') / v('e') * v('r') : 0; put('gc', $$(gc)); put('ec', $$(ec)); put('s', $$(gc - ec)); }`);
  K('carvalue', 'Car Value Drop', 'chart-line', Z.r, '$32,000 new: about $19,000 in 3 years.', 'Rough guess at what a car will be worth. Cars lose about 15% a year.',
    'A rough estimate; real values vary.', f('p', 'Price paid ($)', 32000) + f('y', 'Years from now', 3) + f('r', 'Loss per year (%)', 15),
    R('l', 'Value lost') + M('v', 'Worth about'), `function go() { const val = v('p') * Math.pow(1 - v('r') / 100, v('y')); put('v', $$(Math.round(val / 100) * 100)); put('l', $$(v('p') - val)); }`);
  K('tiresize', 'Tire Size', 'gauge', Z.k, '225/45R17: 25 inches tall.', 'Read a tyre size and see how tall and wide it is.',
    'From the side of the tyre, e.g. 225/45R17.', f('w', 'Width (mm)', 225) + f('a', 'Aspect ratio', 45) + f('r', 'Wheel (in)', 17),
    R('sw', 'Sidewall height') + R('wd', 'Width') + R('rev', 'Revolutions per mile') + M('d', 'Overall height'),
    `function go() { const sw = v('w') * v('a') / 100 / 25.4, d = v('r') + 2 * sw; put('sw', num(sw, 2) + ' in'); put('wd', num(v('w') / 25.4, 2) + ' in'); put('d', num(d, 2) + ' in'); put('rev', d ? num(63360 / (Math.PI * d), 0) : '–'); }`);
  K('rangeleft', 'Range Left', 'car', Z.o, '¼ tank: about 90 miles.', 'How far you can go on what’s in the tank.',
    '', f('t', 'Tank size (gal)', 14) + f('l', 'Fuel left', '0.25', o([['0.125', '⅛'], ['0.25', '¼'], ['0.5', '½'], ['0.75', '¾'], ['1', 'Full']])) + f('m', 'MPG', 28, undefined, true),
    R('g', 'Gallons left') + M('r', 'Miles left'), `function go() { const g = v('t') * +$('l').value; put('g', num(g)); put('r', num(g * v('m'), 0) + ' mi'); }`);
  K('evcharge', 'EV Charging Time', 'zap', Z.te, '20% to 80% at home: 7 hours.', 'How long an electric car takes to charge.',
    'Real times vary with weather and car.', f('b', 'Battery (kWh)', 75) + f('s', 'Start (%)', 20) + f('e', 'End (%)', 80) + f('c', 'Charger', '7.2', o([['1.4', 'Wall outlet (1.4 kW)'], ['7.2', 'Home charger (7.2 kW)'], ['11', 'Home charger (11 kW)'], ['50', 'Fast (50 kW)'], ['150', 'Fast (150 kW)']])),
    R('k', 'Energy added') + M('t', 'Time'), `function go() { const k = v('b') * Math.max(0, v('e') - v('s')) / 100, h = k / (+$('c').value * 0.9); put('k', num(k) + ' kWh'); put('t', Math.floor(h) + ' h ' + Math.round((h % 1) * 60) + ' min'); }`);
  K('stopping', 'Stopping Distance', 'gauge', Z.r, '60 mph: about 240 ft.', 'How far a car travels before it stops, thinking time included.',
    'Dry road, alert driver. Double it in the wet.', f('s', 'Speed (mph)', 60) + f('r', 'Road', '1', o([['1', 'Dry'], ['2', 'Wet'], ['5', 'Snow'], ['10', 'Ice']])),
    R('th', 'Thinking distance') + R('br', 'Braking distance') + M('t', 'Total'), `function go() { const th = v('s') * 1.47 * 1.5, br = v('s') * v('s') / 20 * +$('r').value; put('th', num(th, 0) + ' ft'); put('br', num(br, 0) + ' ft'); put('t', num(th + br, 0) + ' ft'); }`);
  K('carvsride', 'Car vs Rideshare', 'car', Z.v, 'Rideshare saves $3,900 a year.', 'Owning a car compared with rideshares and transit.',
    '', f('c', 'Car costs a month ($)', 750) + f('r', 'Rides a month', 20) + f('p', 'Average ride ($)', 18),
    R('cy', 'Car a year') + R('ry', 'Rides a year') + M('d', 'Difference'), `function go() { const cy = v('c') * 12, ry = v('r') * v('p') * 12; put('cy', $$(cy)); put('ry', $$(ry)); put('d', (cy > ry ? 'Rides save ' : 'Car saves ') + $$(Math.abs(cy - ry))); }`);
  K('transitpass', 'Transit Pass Worth It?', 'train-front', Z.i, '42 rides: the pass saves $27.', 'Is a monthly pass cheaper than paying per ride?',
    '', f('f', 'Single fare ($)', 2.9) + f('p', 'Monthly pass ($)', 95) + f('r', 'Rides a month', 42),
    R('pay', 'Paying per ride') + R('be', 'Break-even') + M('a', 'Answer'), `function go() { const pay = v('f') * v('r'); put('pay', $$(pay)); put('be', v('f') ? Math.ceil(v('p') / v('f')) + ' rides' : '–'); put('a', pay > v('p') ? 'Pass saves ' + $$(pay - v('p')) : 'Pay per ride, save ' + $$(v('p') - pay)); }`);
  K('bikesize', 'Bike Size', 'bike', Z.g, '5′9″: a 54 to 56 cm road bike.', 'What frame size bike fits your height.',
    'Test ride if you can.', f('h', 'Height (in)', 69) + f('t', 'Bike type', 'r', o([['r', 'Road'], ['m', 'Mountain'], ['h', 'Hybrid']])),
    M('s', 'Frame size'), `function go() { const h = v('h'), t = $('t').value; const r = h < 62 ? ['47 to 50 cm', 'XS (13 to 14 in)'] : h < 66 ? ['50 to 53 cm', 'S (15 to 16 in)'] : h < 70 ? ['53 to 56 cm', 'M (17 to 18 in)'] : h < 74 ? ['56 to 59 cm', 'L (19 to 20 in)'] : ['59 to 62 cm', 'XL (21+ in)']; put('s', t === 'r' ? r[0] : r[1]); }`);
  K('fuelstops', 'Fuel Stop Planner', 'map-pin', Z.o, '600 miles: 2 stops.', 'How many fuel stops a long drive needs.',
    'Plans to refill at a quarter tank.', f('d', 'Trip miles', 600) + f('r', 'Full-tank range (mi)', 380),
    R('e', 'Fill up every') + M('s', 'Stops'), `function go() { const e = v('r') * 0.75; put('e', num(e, 0) + ' mi'); put('s', e ? Math.max(0, Math.ceil(v('d') / e) - 1) : '–'); }`);

  return list;
}
