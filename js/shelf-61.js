// Shelf, part sixty-one: handy tools (DIY and tech calculators, small gadgets, lists and how-tos).
import { kit, Z } from './kit2.js';
import { f, o, R, M, TXT } from './kit.js';

export function shelf61(doc) {
  const { list, A, L, G, C, P, K } = kit(doc, 'tools');

  // DIY
  K('shelfspacing', 'Shelf Spacing', 'ruler', Z.br, '5 shelves in 72″: 11.4″ gaps.', 'Space shelves evenly up a bookcase or wall.',
    'Measure the inside height.', f('h', 'Height (in or cm)', 72) + f('n', 'Number of shelves', 5) + f('t', 'Shelf thickness', 0.75) + f('e', 'Count top and bottom as shelves?', '', o([['n', 'No'], ['y', 'Yes']])),
    M('g', 'Gap between shelves') + R('p', 'Shelf tops at'), `function go() { const n = Math.floor(v('n')), inc = $('e').value === 'y'; if (n < 1) return; const k = inc ? n - 1 : n + 1, used = (inc ? n : n) * v('t'), g = (v('h') - used) / Math.max(1, k); put('g', num(g, 2)); const p = []; for (let i = inc ? 0 : 1; i < (inc ? n : n + 1); i++) p.push(num(i * (g + v('t')) + (inc ? v('t') : 0), 1)); put('p', p.join(', ')); }`);
  K('evenspacing', 'Even Spacing', 'ruler', Z.o, '4 frames on a 120″ wall: 14.4″ gaps.', 'Space pictures, hooks, posts or anything evenly along a wall or fence.',
    'Gaps are equal, including at both ends.', f('w', 'Total length', 120) + f('n', 'How many items', 4) + f('s', 'Width of each item', 12, undefined, true),
    M('g', 'Gap') + R('c', 'Centres at'), `function go() { const n = Math.floor(v('n')); if (n < 1) return; const g = (v('w') - n * v('s')) / (n + 1); put('g', num(g, 2)); const c = []; for (let i = 0; i < n; i++) c.push(num(g * (i + 1) + v('s') * i + v('s') / 2, 1)); put('c', c.join(', ')); }`);
  K('cutlist', 'Board Cut Count', 'hammer', Z.br, '8 ft board: 5 pieces of 18″.', 'How many pieces you can cut from a board, allowing for the saw blade.',
    '', f('b', 'Board length (in)', 96) + f('p', 'Piece length (in)', 18) + f('k', 'Blade width (in)', 0.125) + f('n', 'Pieces needed', 12),
    M('c', 'Pieces per board') + R('w', 'Left over per board') + R('bd', 'Boards needed'), `function go() { if (!v('p')) return; const c = Math.floor((v('b') + v('k')) / (v('p') + v('k'))); put('c', c); put('w', num(v('b') - c * v('p') - Math.max(0, c - 1) * v('k'), 2) + ' in'); put('bd', c ? Math.ceil(v('n') / c) : '–'); }`);
  K('mixratio', 'Mix Ratio', 'droplet', Z.t, '4:1 for 500 ml: 400 + 100.', 'Split a total amount by a ratio, for epoxy, paint, cleaners or drinks.',
    '', f('a', 'Part A', 4) + f('b', 'Part B', 1) + f('t', 'Total wanted', 500, undefined, true),
    R('pa', 'Part A amount') + R('pb', 'Part B amount') + M('r', 'Ratio'), `function go() { const s = v('a') + v('b'); if (!s) return; put('pa', num(v('t') * v('a') / s, 2)); put('pb', num(v('t') * v('b') / s, 2)); put('r', v('a') + ' : ' + v('b')); }`);
  K('dilution', 'Dilution Calculator', 'droplets', Z.te, '1:10 in a 32 oz bottle: 2.9 oz.', 'How much concentrate and water for a 1-to-X mix, like cleaners and garden feed.',
    'Always follow the product label.', f('r', 'Ratio 1 :', 10) + f('t', 'Bottle size', 32),
    R('c', 'Concentrate') + M('w', 'Water'), `function go() { const p = v('t') / (1 + v('r')); put('c', num(p, 2)); put('w', num(v('t') - p, 2)); }`);
  K('grout', 'Grout Calculator', 'layout-grid', Z.k, '50 sq ft of 12″ tile: 4 lb.', 'Roughly how much grout to buy for a tiling job.',
    'Estimate; add 10% for waste.', f('a', 'Area (sq ft)', 50) + f('l', 'Tile length (in)', 12) + f('w', 'Tile width (in)', 12) + f('j', 'Joint width (in)', 0.125) + f('d', 'Tile thickness (in)', 0.375, undefined, true),
    M('g', 'Grout needed'), `function go() { if (!v('l') || !v('w')) return; const lb = ((v('l') + v('w')) / (v('l') * v('w'))) * v('j') * v('d') * 144 * v('a') * 0.0518 * 1.1; put('g', num(lb, 1) + ' lb (' + num(lb * 0.4536, 1) + ' kg)'); }`);
  K('caulktubes', 'Caulk Tubes', 'droplet', Z.b, '60 ft of ¼″ bead: 2 tubes.', 'How many tubes of caulk or sealant you need.',
    'Based on a standard 10 oz tube.', f('l', 'Length (ft)', 60) + f('b', 'Bead size', '0.25', o([['0.125', '⅛ in'], ['0.25', '¼ in'], ['0.375', '⅜ in'], ['0.5', '½ in']])),
    M('t', 'Tubes'), `function go() { const b = +$('b').value, ftPerTube = 18.05 / (b * b * 12) * 1; put('t', Math.ceil(v('l') / ftPerTube * 1.1) + ' (about ' + num(ftPerTube, 0) + ' ft per tube)'); }`);
  K('insulation', 'Insulation Rolls', 'house', Z.y, '400 sq ft attic: 10 rolls.', 'How many rolls or bags of insulation for an attic or wall.',
    'Check the coverage printed on your product.', f('a', 'Area (sq ft)', 400) + f('c', 'Coverage per roll (sq ft)', 40),
    M('r', 'Rolls') + R('x', 'With 10% extra'), `function go() { if (!v('c')) return; put('r', Math.ceil(v('a') / v('c'))); put('x', Math.ceil(v('a') * 1.1 / v('c'))); }`);
  K('trimcalc', 'Trim and Baseboard', 'ruler', Z.br, '12×14 room: 6 pieces of 8 ft.', 'How much baseboard, crown or trim to buy for a room.',
    '', f('l', 'Room length (ft)', 14) + f('w', 'Room width (ft)', 12) + f('d', 'Doorways (3 ft each)', 1) + f('p', 'Piece length (ft)', 8),
    M('n', 'Pieces') + R('t', 'Total length'), `function go() { const t = 2 * (v('l') + v('w')) - 3 * v('d'); put('t', num(t, 1) + ' ft'); put('n', v('p') ? Math.ceil(t * 1.1 / v('p')) : '–'); }`);
  K('deckstain', 'Deck Stain', 'palette', Z.br, '300 sq ft deck: 2 gallons.', 'How much stain or sealer for a deck or fence.',
    'Rough wood soaks up more; check the can.', f('a', 'Area (sq ft)', 300) + f('c', 'Coats', 2) + f('r', 'Coverage (sq ft per gallon)', 250, undefined, true),
    M('g', 'Gallons'), `function go() { if (!v('r')) return; put('g', num(v('a') * v('c') / v('r'), 1) + ' (buy ' + Math.ceil(v('a') * v('c') / v('r')) + ')'); }`);
  K('dehumidifier', 'Dehumidifier Size', 'droplets', Z.t, 'Damp 1,000 sq ft: 35 pints.', 'Which dehumidifier capacity (pints per day) fits your space.',
    'Based on the old AHAM sizing guide; a rough estimate.', f('a', 'Area (sq ft)', 1000) + f('d', 'How damp', '1', o([['0', 'Musty smell'], ['1', 'Damp, feels clammy'], ['2', 'Wet, sweating walls'], ['3', 'Standing water']])),
    M('p', 'Capacity'), `function go() { const base = [[500, 10, 12, 14, 16], [1000, 14, 17, 20, 23], [1500, 18, 22, 26, 30], [2000, 22, 27, 32, 37], [2500, 26, 32, 38, 44]], d = +$('d').value; let row = base.find((r) => v('a') <= r[0]) || base[4]; const pints = row[d + 1] * (v('a') > 2500 ? v('a') / 2500 : 1); put('p', 'About ' + Math.round(pints * 1.5) + ' pints a day (new rating)'); }`);
  K('playsand', 'Play Sand', 'package', Z.y, '4×4 ft sandbox: 12 bags.', 'How many bags of sand for a sandbox.',
    'Based on 50 lb bags at about 0.5 cu ft each.', f('l', 'Length (ft)', 4) + f('w', 'Width (ft)', 4) + f('d', 'Depth (in)', 6) + f('b', 'Bag size (cu ft)', 0.5),
    M('n', 'Bags') + R('c', 'Volume'), `function go() { const c = v('l') * v('w') * v('d') / 12; put('c', num(c, 1) + ' cu ft'); put('n', v('b') ? Math.ceil(c / v('b')) : '–'); }`);
  K('studs', 'Studs for a Wall', 'hammer', Z.br, '12 ft wall at 16″: 10 studs.', 'How many studs and plates to frame a wall.',
    '', f('l', 'Wall length (ft)', 12) + f('s', 'Spacing', '16', o([['16', '16 in on centre'], ['24', '24 in on centre'], ['12', '12 in on centre']])) + f('c', 'Corners and openings', 0, undefined, true),
    M('n', 'Studs') + R('p', 'Plates (top ×2 + bottom)'), `function go() { const n = Math.ceil(v('l') * 12 / +$('s').value) + 1 + v('c') * 2; put('n', n); put('p', num(v('l') * 3, 0) + ' ft'); }`);
  K('circuitload', 'Circuit Load', 'zap', Z.r, '1,800 W on 15 A: 100%.', 'Is a circuit overloaded? Add up the watts of what’s plugged in.',
    'Keep continuous loads under 80% of the breaker.', f('w', 'Total watts', 1500) + f('a', 'Breaker', '15', o([['15', '15 amp'], ['20', '20 amp'], ['30', '30 amp']])) + f('v', 'Volts', '120', o([['120', '120 V'], ['230', '230 V'], ['240', '240 V']])),
    M('p', 'Load') + R('am', 'Amps drawn') + R('s', 'Safe continuous limit'), `function go() { const am = v('w') / +$('v').value, cap = +$('a').value; put('am', num(am, 1) + ' A'); put('p', num(am / cap * 100, 0) + '%' + (am > cap ? ' (too much)' : am > cap * 0.8 ? ' (over 80%)' : ' (OK)')); put('s', num(cap * 0.8 * +$('v').value, 0) + ' W'); }`);
  K('waterheater', 'Water Heater Size', 'droplets', Z.o, '4 people: 50 to 60 gallons.', 'What size hot water tank fits your household.',
    'Based on peak-hour demand; tankless is sized by flow instead.', f('p', 'People at home', 4) + f('s', 'Showers in the busiest hour', 2),
    M('t', 'Tank size') + R('fh', 'First-hour rating to look for'), `function go() { const fh = v('s') * 20 + 12 + Math.max(0, v('p') - v('s')) * 5; put('fh', num(fh, 0) + ' gallons'); put('t', v('p') <= 2 ? '30 to 40 gallons' : v('p') <= 3 ? '40 to 50 gallons' : v('p') <= 5 ? '50 to 60 gallons' : '65 to 80 gallons'); }`);
  K('roomlight', 'Lumens for a Room', 'lightbulb', Z.y, '150 sq ft kitchen: 7,500 lm.', 'How much light (lumens) a room needs.',
    '', f('a', 'Room size (sq ft)', 150) + f('r', 'Room', '50', o([['50', 'Kitchen'], ['80', 'Bathroom (vanity)'], ['20', 'Living room'], ['15', 'Bedroom'], ['40', 'Home office'], ['30', 'Dining room'], ['10', 'Hallway']])),
    M('l', 'Total lumens') + R('b', '800 lm bulbs'), `function go() { const l = v('a') * +$('r').value; put('l', num(l, 0) + ' lm'); put('b', Math.ceil(l / 800)); }`);
  K('tvmount', 'TV Mounting Height', 'tv', Z.k, '55″ TV: centre at 42″.', 'How high to mount a TV so the centre is at seated eye level.',
    'Eye level seated is about 40 to 42 inches.', f('s', 'TV size (inches)', 55) + f('e', 'Seated eye height (in)', 42),
    M('c', 'Centre of screen') + R('b', 'Bottom edge') + R('t', 'Top edge'), `function go() { const h = v('s') * 0.49; put('c', num(v('e'), 1) + ' in from floor'); put('b', num(v('e') - h / 2, 1) + ' in'); put('t', num(v('e') + h / 2, 1) + ' in'); }`);

  // Tech
  K('ppi', 'Screen Pixel Density', 'tv', Z.i, '27″ 4K: 163 PPI.', 'Pixels per inch for any screen, from its resolution and size.',
    '', f('w', 'Width (px)', 3840) + f('h', 'Height (px)', 2160) + f('d', 'Diagonal (inches)', 27, undefined, true),
    M('p', 'PPI') + R('mp', 'Megapixels') + R('dp', 'Dot pitch'), `function go() { if (!v('d')) return; const p = Math.hypot(v('w'), v('h')) / v('d'); put('p', num(p, 0)); put('mp', num(v('w') * v('h') / 1e6, 1)); put('dp', num(25.4 / p, 3) + ' mm'); }`);
  K('mahwh', 'Battery mAh to Wh', 'zap', Z.y, '20,000 mAh = 74 Wh. OK to fly.', 'Turn a power bank’s mAh into watt-hours, and check airline carry-on limits.',
    'Most airlines allow up to 100 Wh without approval, carry-on only.', f('m', 'Capacity (mAh)', 20000) + f('v', 'Voltage', 3.7),
    M('w', 'Watt-hours') + R('a', 'Airline'), `function go() { const w = v('m') * v('v') / 1000; put('w', num(w, 1) + ' Wh'); put('a', w <= 100 ? 'Usually fine in carry-on' : w <= 160 ? 'Needs airline approval' : 'Not allowed'); }`);
  K('chargetime', 'Charge Time', 'zap', Z.g, '5,000 mAh at 2 A: about 3 h.', 'Roughly how long a battery or power bank takes to charge.',
    'Real charging slows near full, so this adds 20%.', f('m', 'Battery (mAh)', 5000) + f('a', 'Charger output (amps)', 2) + f('s', 'Starting charge (%)', 0),
    M('t', 'About'), `function go() { if (!v('a')) return; const h = v('m') * (1 - v('s') / 100) / (v('a') * 1000) * 1.2; put('t', Math.floor(h) + ' h ' + Math.round(h % 1 * 60) + ' m'); }`);
  K('datausage', 'Phone Data Use', 'phone', Z.b, '1 h of HD video a day: 90 GB.', 'Estimate how much mobile data you use in a month.',
    'Rough averages; streaming quality matters most.', f('v', 'Video, hours a day', 1) + f('q', 'Video quality', '3', o([['0.7', 'Standard'], ['3', 'HD'], ['7', '4K']])) + f('m', 'Music, hours a day', 2) + f('s', 'Social and web, hours a day', 2) + f('c', 'Video calls, hours a week', 2, undefined, true),
    M('t', 'A month') + R('d', 'A day'), `function go() { const d = v('v') * +$('q').value + v('m') * 0.07 + v('s') * 0.3 + v('c') * 1 / 7; put('d', num(d, 2) + ' GB'); put('t', num(d * 30, 1) + ' GB'); }`);
  K('printcost', 'Printing Cost', 'file-text', Z.k, '$0.08 a page in colour.', 'What each printed page really costs in ink or toner and paper.',
    '', f('c', 'Cartridge price ($)', 35) + f('y', 'Page yield', 400) + f('p', 'Paper per ream ($)', 9) + f('n', 'Pages to print', 50),
    M('pp', 'Per page') + R('t', 'This job'), `function go() { if (!v('y')) return; const pp = v('c') / v('y') + v('p') / 500; put('pp', $$(pp)); put('t', $$(pp * v('n'))); }`);
  K('tirechange', 'Tire Size Change', 'car', Z.k, 'Bigger tires: 60 mph is really 61.', 'Compare two tire sizes and see how far off your speedometer will be after the change.',
    'From the sidewall: width/aspect R rim.', f('a', 'Current size', '225/45R17', TXT) + f('b', 'New size (optional)', '235/40R18', TXT),
    R('da', 'Current diameter') + R('db', 'New diameter') + M('e', 'At 60 mph you’d really go'), `function go() { const p = (s) => { const m = (s || '').match(/(\\d+)\\/(\\d+)\\D*(\\d+)/); return m ? (2 * m[1] * m[2] / 100) / 25.4 + +m[3] : 0; }, a = p($('a').value), b = p($('b').value); put('da', a ? num(a, 2) + ' in, ' + num(63360 / (a * Math.PI), 0) + ' rev/mile' : '–'); put('db', b ? num(b, 2) + ' in (' + num((b / a - 1) * 100, 1) + '%)' : '–'); put('e', a && b ? num(60 * b / a, 1) + ' mph' : '–'); }`);
  K('bikegears', 'Bike Gear Ratio', 'bike', Z.g, '50/17: 2.94 ratio.', 'Gear ratio, gear inches and speed at a cadence for any chainring and cog.',
    '', f('c', 'Chainring teeth', 50) + f('g', 'Cog teeth', 17) + f('w', 'Wheel', '27.0', o([['27.0', '700c road'], ['29.0', '29er MTB'], ['27.5', '27.5″ MTB'], ['26.0', '26″'], ['20.0', '20″']])) + f('r', 'Cadence (rpm)', 90),
    M('ra', 'Ratio') + R('gi', 'Gear inches') + R('sp', 'Speed'), `function go() { if (!v('g')) return; const ra = v('c') / v('g'), gi = ra * +$('w').value, mph = gi * Math.PI * v('r') * 60 / 63360; put('ra', num(ra, 2)); put('gi', num(gi, 1)); put('sp', num(mph, 1) + ' mph (' + num(mph * 1.609, 1) + ' km/h)'); }`);
  K('yeastconv', 'Yeast Converter', 'utensils', Z.y, '1 packet = 2¼ tsp = 7 g.', 'Swap between fresh, active dry and instant yeast.',
    '', f('x', 'Amount (g)', 7) + f('a', 'Type you have in the recipe', '', o([['ad', 'Active dry'], ['in', 'Instant'], ['fr', 'Fresh']])),
    R('ad', 'Active dry') + R('in', 'Instant') + R('fr', 'Fresh') + M('ts', 'Instant, in teaspoons'), `function go() { const k = { ad: 1, in: 0.75, fr: 2.5 }, base = v('x') / k[$('a').value]; put('ad', num(base, 1) + ' g'); put('in', num(base * 0.75, 1) + ' g'); put('fr', num(base * 2.5, 1) + ' g'); put('ts', num(base * 0.75 / 3.1, 2) + ' tsp'); }`);
  K('howmanyfit', 'How Many Fit in a Box', 'package', Z.br, '24 fit in a 12×12×12 box.', 'How many smaller boxes or items fit in a bigger box, trying every way round.',
    'Assumes items are box-shaped and packed neatly.', f('L', 'Box length', 12) + f('W', 'Box width', 12) + f('H', 'Box height', 12) + f('l', 'Item length', 6) + f('w', 'Item width', 4) + f('h', 'Item height', 3),
    M('n', 'Fit'), `function go() { const B = [v('L'), v('W'), v('H')], I = [v('l'), v('w'), v('h')]; if (I.some((x) => !x)) return; const P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; let best = 0; P.forEach((p) => { best = Math.max(best, Math.floor(B[0] / I[p[0]]) * Math.floor(B[1] / I[p[1]]) * Math.floor(B[2] / I[p[2]])); }); put('n', best); }`);
  K('tankvolume', 'Tank Volume', 'droplets', Z.t, '24″ × 48″ drum: 94 gallons.', 'How much a round or rectangular tank holds, and how much is in it now.',
    'Measurements in inches.', f('s', 'Shape', '', o([['c', 'Round, standing'], ['r', 'Rectangular'], ['h', 'Round, lying down']])) + f('d', 'Diameter or length', 24) + f('w', 'Width (rectangular)', 0) + f('h', 'Height or length', 48) + f('f', 'Fill depth (optional)', 0, undefined, true),
    M('g', 'Holds') + R('n', 'In it now'), `function go() { const s = $('s').value, d = v('d'), h = v('h'), gal = (ci) => ci / 231; let full, now; if (s === 'r') { full = d * v('w') * h; now = d * v('w') * (v('f') || h); } else if (s === 'c') { full = Math.PI * d * d / 4 * h; now = Math.PI * d * d / 4 * (v('f') || h); } else { const r = d / 2, f = Math.min(v('f') || d, d); full = Math.PI * r * r * h; now = (r * r * Math.acos((r - f) / r) - (r - f) * Math.sqrt(Math.max(0, 2 * r * f - f * f))) * h; } put('g', num(gal(full), 1) + ' gal (' + num(full * 0.016387, 0) + ' L)'); put('n', num(gal(now), 1) + ' gal'); }`);
  K('waterweight', 'Water Weight', 'weight', Z.b, '5 gallons = 41.7 lb.', 'How heavy a volume of water is, for tanks, pools and carrying.',
    '', f('x', 'Amount', 5) + f('u', 'Unit', '', o([['gal', 'US gallons'], ['l', 'Litres'], ['cuft', 'Cubic feet']])),
    M('lb', 'Pounds') + R('kg', 'Kilograms'), `function go() { const kg = v('x') * ({ gal: 3.785, l: 1, cuft: 28.317 })[$('u').value]; put('lb', num(kg * 2.2046, 1) + ' lb'); put('kg', num(kg, 1) + ' kg'); }`);
  K('propane', 'Propane Tank Left', 'flame', Z.o, '28 lb tank: half full.', 'How much propane is left in a 20 lb grill tank, by weight.',
    'Empty weight (TW) is stamped on the collar, usually about 17 lb.', f('g', 'Weight now (lb)', 28) + f('t', 'Empty weight TW (lb)', 17) + f('c', 'Full capacity (lb)', 20),
    M('p', 'Left') + R('lb', 'Propane') + R('h', 'Grilling time'), `function go() { const lb = Math.max(0, v('g') - v('t')); put('lb', num(lb, 1) + ' lb'); put('p', v('c') ? Math.min(100, Math.round(lb / v('c') * 100)) + '%' : '–'); put('h', 'About ' + num(lb * 1, 0) + ' hours on medium'); }`);
  K('shadowheight', 'Height From a Shadow', 'sun', Z.y, 'Tree shadow 30 ft: 40 ft tall.', 'Work out the height of a tree or building from shadows.',
    'Measure both shadows at the same time.', f('p', 'Your height', 6) + f('s', 'Your shadow', 4.5) + f('o', 'Object’s shadow', 30, undefined, true),
    M('h', 'Object height'), `function go() { if (!v('s')) return; put('h', num(v('p') * v('o') / v('s'), 1)); }`);
  K('horizon', 'Distance to the Horizon', 'globe', Z.te, 'Eyes at 6 ft: 3 miles.', 'How far you can see to the horizon from a given height.',
    'Ignores hills and weather.', f('h', 'Eye height (ft)', 6) + f('t', 'Target height (ft, optional)', 0),
    M('d', 'Horizon') + R('t2', 'Can see top of target from'), `function go() { const d = (x) => 1.22 * Math.sqrt(x); put('d', num(d(v('h')), 1) + ' mi (' + num(d(v('h')) * 1.609, 1) + ' km)'); put('t2', num(d(v('h')) + d(v('t')), 1) + ' mi'); }`);
  K('pageswords', 'Pages and Words', 'file-text', Z.v, '1,500 words: about 3 pages.', 'Turn a word count into pages, or pages into words.',
    'Single-spaced 12 pt is about 500 words a page.', f('w', 'Words', 1500) + f('s', 'Spacing', '500', o([['500', 'Single'], ['250', 'Double'], ['330', '1.5']])),
    M('p', 'Pages') + R('h', 'Handwritten pages'), `function go() { put('p', num(v('w') / +$('s').value, 1)); put('h', num(v('w') / 200, 1)); }`);
  K('hexrgb', 'Colour Code Converter', 'palette', Z.p, '#3f7d3a = rgb(63, 125, 58).', 'Convert colour codes between hex, RGB and HSL, with a swatch.',
    '', f('x', 'Hex or rgb', '#3f7d3a', TXT, true),
    '<div id="sw"></div>' + R('h', 'Hex') + R('r', 'RGB') + M('s', 'HSL'), `function go() { const t = $('x').value.trim(); let r, g, b; const m = t.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i), n = t.match(/(\\d+)\\D+(\\d+)\\D+(\\d+)/); if (m) { let h = m[1]; if (h.length === 3) h = h.split('').map((c) => c + c).join(''); r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4), 16); } else if (n) { [r, g, b] = [n[1], n[2], n[3]].map((x) => Math.min(255, +x)); } else return; const hex = '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join(''); $('sw').style.background = hex; put('h', hex); put('r', 'rgb(' + r + ', ' + g + ', ' + b + ')'); const R1 = r / 255, G1 = g / 255, B1 = b / 255, mx = Math.max(R1, G1, B1), mn = Math.min(R1, G1, B1), l = (mx + mn) / 2, d = mx - mn; let hu = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); hu = mx === R1 ? ((G1 - B1) / d) % 6 : mx === G1 ? (B1 - R1) / d + 2 : (R1 - G1) / d + 4; hu = Math.round(hu * 60); if (hu < 0) hu += 360; } put('s', 'hsl(' + hu + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)'); }`,
    '#sw{height:80px;border-radius:4px;margin-bottom:10px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}');
  K('contrastcheck', 'Colour Contrast Check', 'palette', Z.k, '4.5:1 or more for text.', 'Check whether text and background colours are easy enough to read (WCAG contrast).',
    '', f('a', 'Text colour', '#23201b', TXT) + f('b', 'Background', '#f6f1e7', TXT),
    '<div id="pv">Sample text Aa</div>' + M('r', 'Contrast ratio') + R('n', 'Normal text') + R('l', 'Large text'), `function go() { const p = (t) => { let h = (t.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i) || [])[1]; if (!h) return null; if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }, L = (c) => { const [r, g, b] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, a = p($('a').value), b = p($('b').value); if (!a || !b) return; const la = L(a), lb = L(b), r = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); $('pv').style.color = 'rgb(' + a + ')'; $('pv').style.background = 'rgb(' + b + ')'; put('r', num(r, 2) + ' : 1'); put('n', r >= 7 ? 'Excellent (AAA)' : r >= 4.5 ? 'Pass (AA)' : 'Too low'); put('l', r >= 4.5 ? 'Excellent (AAA)' : r >= 3 ? 'Pass (AA)' : 'Too low'); }`,
    '#pv{display:block!important;padding:18px;border-radius:4px;font:600 22px var(--serif);margin-bottom:10px;text-align:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}');

  // Small gadgets
  A('teleprompter', 'Teleprompter', 'file-text', Z.k, 'Your words scroll, big and slow.', 'Paste a speech or script and read it as it scrolls, at your own speed. Tap to pause.',
    {
      css: `textarea{width:100%;min-height:40vh;margin-top:14px;font:inherit;font-size:17px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule)}.row{display:flex;gap:10px;align-items:center;margin-top:12px}.row label{flex:1;font-size:13px;color:var(--mute)}.row input{width:100%}#go{width:100%;margin-top:14px;min-height:52px}#pr{position:fixed;inset:0;background:#111;color:#fff;overflow:hidden;display:none;z-index:9}#pr div{padding:45vh 7vw 80vh;font:600 var(--fs,40px)/1.45 var(--serif);white-space:pre-wrap}#pr.flip div{transform:scaleX(-1)}#bar{position:fixed;left:0;right:0;top:40vh;height:2px;background:rgba(255,255,255,.25);z-index:10;display:none}#x{position:fixed;top:max(12px,env(safe-area-inset-top));right:12px;z-index:11;display:none}`,
      body: `<h1>Teleprompter</h1><div class="mute">Tap the scrolling text to pause or carry on.</div><textarea id="t" placeholder="Paste your script here"></textarea><div class="row"><label>Speed<input id="sp" type="range" min="10" max="200" value="60"></label><label>Size<input id="fs" type="range" min="24" max="80" value="40"></label></div><div class="row"><label><input id="fl" type="checkbox" style="width:auto"> Mirror (for a glass prompter)</label></div><button class="primary" id="go">Start</button><div id="pr"><div id="tx"></div></div><div id="bar"></div><button id="x">Done</button>`,
      js: `const S = load('teleprompter', { t: 'Good evening, everyone.\\n\\nThank you all for coming tonight. Paste your own words here, then press Start.', sp: 60, fs: 40 });
$('t').value = S.t; $('sp').value = S.sp; $('fs').value = S.fs;
const save = () => { S.t = $('t').value; S.sp = +$('sp').value; S.fs = +$('fs').value; keep('teleprompter', S); };
['t', 'sp', 'fs'].forEach((id) => $(id).addEventListener('input', save));
let y = 0, run = false, last = 0;
function step(ts) { if (!$('pr').style.display || $('pr').style.display === 'none') return; if (run) { y += (ts - last) / 1000 * S.sp; $('tx').style.transform = 'translateY(' + -y + 'px)' + ($('fl').checked ? ' scaleX(-1)' : ''); } last = ts; requestAnimationFrame(step); }
$('go').onclick = () => { $('tx').textContent = S.t; $('pr').style.setProperty('--fs', S.fs + 'px'); y = 0; run = true; ['pr', 'bar', 'x'].forEach((i) => ($(i).style.display = 'block')); last = performance.now(); requestAnimationFrame(step); };
$('pr').onclick = () => { run = !run; };
$('x').onclick = () => { ['pr', 'bar', 'x'].forEach((i) => ($(i).style.display = 'none')); };`,
    });
  A('multicounter', 'Several Counters', 'hash', Z.b, 'Laps: 12. Cups: 3. Stitches: 40.', 'Keep several named tallies at once, each with its own plus and minus.',
    {
      css: `.c{display:flex;align-items:center;gap:10px;padding:12px;margin-top:10px}.c input{flex:1;min-width:0;font:inherit;font-size:16px;border:0;background:transparent;color:var(--fg)}.c b{font:600 30px var(--serif);min-width:56px;text-align:center}.c button{min-width:48px;min-height:48px;padding:0;font-size:22px}#add{width:100%;margin-top:14px}#rs{width:100%;margin-top:8px}`,
      body: `<h1>Several Counters</h1><div class="mute">Name each one. Long-press the number to reset it.</div><div id="l"></div><button class="primary" id="add">Add a counter</button><button id="rs">Reset all to zero</button>`,
      js: `let C = load('multicounter', [{ n: 'Laps', v: 0 }, { n: 'Cups of water', v: 0 }]);
const save = () => keep('multicounter', C);
function draw() { $('l').innerHTML = C.map((c, i) => '<div class="card c"><input data-i="' + i + '" value="' + esc(c.n) + '" aria-label="Name"><button data-m="' + i + '" aria-label="Minus">−</button><b data-r="' + i + '">' + c.v + '</b><button data-p="' + i + '" aria-label="Plus">+</button></div>').join(''); }
$('l').addEventListener('click', (e) => { const t = e.target; if (t.dataset.p != null) C[t.dataset.p].v++; else if (t.dataset.m != null) C[t.dataset.m].v = Math.max(0, C[t.dataset.m].v - 1); else return; save(); draw(); });
$('l').addEventListener('input', (e) => { const i = e.target.dataset.i; if (i == null) return; C[i].n = e.target.value; save(); });
$('l').addEventListener('change', (e) => { const i = e.target.dataset.i; if (i != null && !e.target.value.trim()) { C.splice(i, 1); save(); draw(); } });
let lp; $('l').addEventListener('pointerdown', (e) => { const r = e.target.dataset.r; if (r == null) return; lp = setTimeout(() => { C[r].v = 0; save(); draw(); }, 700); });
['pointerup', 'pointerleave'].forEach((ev) => $('l').addEventListener(ev, () => clearTimeout(lp)));
$('add').onclick = () => { C.push({ n: 'Counter ' + (C.length + 1), v: 0 }); save(); draw(); };
$('rs').onclick = () => { C.forEach((c) => (c.v = 0)); save(); draw(); };
draw();`,
    });
  A('screenruler', 'On-Screen Ruler', 'ruler', Z.br, 'Measure small things on your screen.', 'A ruler in inches and centimetres. Set it once against a bank card for accuracy.',
    {
      css: `#ru{position:relative;height:120px;margin-top:16px;background:var(--card);overflow:hidden;box-shadow:inset 0 -1px 0 var(--rule)}#ru i{position:absolute;top:0;width:1px;background:var(--fg)}#ru span{position:absolute;top:44px;font-size:12px;transform:translateX(-50%)}#ru.in span{top:auto;bottom:4px}#cal{margin-top:16px}#cal input{width:100%}#card{height:54px;margin-top:8px;border-radius:4px;background:var(--accent);opacity:.25}.seg{display:flex;gap:6px;margin-top:14px}.seg button{flex:1}.seg button.on{background:var(--accent);color:#fff}`,
      body: `<h1>On-Screen Ruler</h1><div class="seg"><button id="bcm" class="on">Centimetres</button><button id="bin">Inches</button></div><div id="ru"></div><div id="cal" class="card" style="padding:14px"><b>Set it up once</b><div class="mute">Hold a bank card against the shaded bar and slide until they match in width.</div><div id="card"></div><input id="k" type="range" min="200" max="600" step="1"></div>`,
      js: `const S = load('screenruler', { card: 323, u: 'cm' });
$('k').value = S.card;
function draw() { const pxmm = S.card / 85.6; $('card').style.width = S.card + 'px'; const w = $('ru').clientWidth; let h = ''; if (S.u === 'cm') { for (let mm = 0; mm * pxmm < w; mm++) { const big = mm % 10 === 0, mid = mm % 5 === 0; h += '<i style="left:' + mm * pxmm + 'px;height:' + (big ? 40 : mid ? 28 : 16) + 'px"></i>' + (big && mm ? '<span style="left:' + mm * pxmm + 'px">' + mm / 10 + '</span>' : ''); } } else { const pxin = pxmm * 25.4; for (let s = 0; s * pxin / 16 < w; s++) { const x = s * pxin / 16, L = s % 16 === 0 ? 40 : s % 8 === 0 ? 30 : s % 4 === 0 ? 22 : s % 2 === 0 ? 15 : 9; h += '<i style="left:' + x + 'px;height:' + L + 'px"></i>' + (s % 16 === 0 && s ? '<span style="left:' + x + 'px">' + s / 16 + '</span>' : ''); } } $('ru').innerHTML = h; $('bcm').classList.toggle('on', S.u === 'cm'); $('bin').classList.toggle('on', S.u === 'in'); }
$('k').addEventListener('input', () => { S.card = +$('k').value; keep('screenruler', S); draw(); });
$('bcm').onclick = () => { S.u = 'cm'; keep('screenruler', S); draw(); };
$('bin').onclick = () => { S.u = 'in'; keep('screenruler', S); draw(); };
addEventListener('resize', draw); draw();`,
    });
  A('randomcolour', 'Random Colour', 'palette', Z.v, 'Today’s colour: #5b8def.', 'A random colour with its codes, for paint ideas, games and design. Tap for another.',
    {
      css: `#sw{height:46vh;border-radius:4px;margin-top:16px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);display:flex;align-items:flex-end;padding:16px;font:600 28px var(--serif)}#go{width:100%;margin-top:14px;min-height:52px}#info{margin-top:12px}#info div{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--rule)}#h{margin-top:14px;display:flex;gap:6px;flex-wrap:wrap}#h button{width:40px;height:40px;min-height:0;padding:0;border-radius:4px}`,
      body: `<h1>Random Colour</h1><div id="sw"></div><button class="primary" id="go">Another colour</button><div id="info"></div><div class="mute" style="margin-top:14px">Recent</div><div id="h"></div>`,
      js: `let H = load('randomcolour', []);
const hex = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
function show(c) { const r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5), 16), dark = (r * 299 + g * 587 + b * 114) / 1000 < 140; $('sw').style.background = c; $('sw').style.color = dark ? '#fff' : '#23201b'; $('sw').textContent = c; $('info').innerHTML = '<div><span>Hex</span><b>' + c + '</b></div><div><span>RGB</span><b>' + r + ', ' + g + ', ' + b + '</b></div>'; $('h').innerHTML = H.map((x) => '<button style="background:' + x + '" data-c="' + x + '" aria-label="' + x + '"></button>').join(''); }
$('go').onclick = () => { const c = hex(); H = [c, ...H.filter((x) => x !== c)].slice(0, 12); keep('randomcolour', H); show(c); };
$('h').onclick = (e) => { if (e.target.dataset.c) show(e.target.dataset.c); };
show(H[0] || hex());`,
    });

  // Lists
  L('inkcartridges', 'Printer Ink and Toner', 'file-text', Z.k, 'HP 67XL black, last bought March.', 'The exact ink or toner each printer takes, so you buy the right one.',
    [['p', 'Printer', 'text'], ['c', 'Cartridge number', 'text'], ['w', 'Where to buy', 'text'], ['d', 'Last bought', 'date']], { sub: 'One line per cartridge.', sort: { k: 'p' } });
  L('chargers', 'Which Charger Fits', 'zap', Z.y, 'Drill: 18V pack, grey charger.', 'Which charger and cable goes with which gadget, for the drawer of mystery cables.',
    [['g', 'Gadget', 'text'], ['c', 'Charger or cable', 'text'], ['w', 'Watts or volts', 'text'], ['l', 'Kept where', 'text']], { sort: { k: 'g' } });
  L('softwarelicences', 'Software Licences', 'key', Z.i, 'Photo editor: renews June 3.', 'Keep track of software you’ve bought, renewal dates and which account it’s on.',
    [['n', 'Software', 'text'], ['a', 'Account email', 'text'], ['r', 'Renews', 'date'], ['c', 'Cost', 'money']], { sort: { k: 'r' }, dueIn: 'r', total: { k: 'c', label: '$ a year in all' } });
  L('remotecodes', 'TV Remote Codes', 'tv', Z.b, 'Soundbar: code 1203.', 'Universal remote and setup codes for the TVs and boxes in the house.',
    [['d', 'Device', 'text'], ['b', 'Brand and model', 'text'], ['c', 'Code', 'text'], ['n', 'Notes', 'text']], { sort: { k: 'd' } });
  L('partnumbers', 'Part Numbers', 'wrench', Z.br, 'Fridge water filter: EDR1RXD1.', 'Model and part numbers for things you replace: filters, bulbs, belts, blades.',
    [['i', 'Item', 'text'], ['p', 'Part number', 'text'], ['f', 'Fits', 'text'], ['d', 'Last replaced', 'date']], { sort: { k: 'i' } });
  L('serials', 'Serial Numbers', 'hash', Z.k, 'Bike: WTU123456.', 'Serial numbers of bikes, laptops and gear, for insurance, theft reports and repairs.',
    [['i', 'Item', 'text'], ['s', 'Serial number', 'text'], ['b', 'Bought', 'date'], ['c', 'Price', 'money']], { sort: { k: 'i' }, total: { k: 'c', label: '$ in all' } });

  // Pickers
  P('randomletter', 'Random Letter', 'languages', Z.r, 'Your letter: M.', 'Pick a random letter for word games, name games and categories.',
    'Tap for a letter. Q, X and Z are left out by default.', 'Pick a letter', 'A B C D E F G H I J K L M N O P R S T U V W Y'.split(' '), 'Add a letter');
  P('randomcountry', 'Random Country', 'globe', Z.t, 'Today: Portugal.', 'Pick a random country, for dinner themes, quizzes, school projects or travel dreams.',
    '', 'Pick a country', ['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia', 'Cuba', 'Denmark', 'Egypt', 'Ethiopia', 'Finland', 'France', 'Germany', 'Ghana', 'Greece', 'Iceland', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Kenya', 'Lebanon', 'Malaysia', 'Mexico', 'Morocco', 'Nepal', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Peru', 'Philippines', 'Poland', 'Portugal', 'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey', 'United Kingdom', 'Vietnam'], 'Add a country');
  P('randomword', 'Random Word', 'book-open', Z.v, 'Your word: lighthouse.', 'A random everyday word, for drawing, writing, guessing and party games.',
    '', 'Pick a word', ['lighthouse', 'pancake', 'umbrella', 'giraffe', 'backpack', 'volcano', 'guitar', 'snowman', 'bicycle', 'rainbow', 'pineapple', 'rocket', 'castle', 'octopus', 'campfire', 'kite', 'dragon', 'sandwich', 'island', 'robot', 'tornado', 'penguin', 'treasure', 'garden', 'train', 'mirror', 'balloon', 'library', 'cactus', 'whistle', 'pirate', 'ladder', 'jellyfish', 'compass', 'blanket', 'teapot', 'fireworks', 'skateboard', 'waterfall', 'telescope'], 'Add a word');

  // How-tos
  G('drillbits', 'Drill Bit Types', 'hammer', Z.k, 'Masonry bit for brick and plaster.', 'Which drill bit to use for wood, metal, tile and walls.',
    'Turn hammer mode off for tile and glass.', [['Bits', [['Twist (HSS)', 'Wood, plastic, thin metal'], ['Brad point', 'Clean holes in wood'], ['Masonry', 'Brick, concrete, plaster (hammer mode)'], ['Spade', 'Big holes in wood'], ['Hole saw', 'Very big holes, door locks'], ['Tile / glass', 'Spear tip, slow speed, water'], ['Cobalt', 'Hard metal'], ['Countersink', 'Screw heads sit flush']]]]);
  G('sawtypes', 'Saw Types', 'hammer', Z.br, 'Jigsaw for curves.', 'Which saw is right for the job.',
    'Wear eye protection with power saws.', [['Hand', [['Handsaw', 'Straight cuts in wood'], ['Hacksaw', 'Metal and plastic pipe'], ['Coping saw', 'Fine curves'], ['Pruning saw', 'Branches']]], ['Power', [['Circular saw', 'Long straight cuts, sheets'], ['Jigsaw', 'Curves and shapes'], ['Mitre saw', 'Accurate angled cuts, trim'], ['Reciprocating saw', 'Demolition, rough cuts'], ['Table saw', 'Rip cuts, repeat cuts']]]]);
  G('paintbrushes', 'Brushes and Rollers', 'palette', Z.p, 'Smooth walls: 3/8″ nap.', 'Which brush and roller to use for walls, trim and outdoor jobs.',
    '', [['Roller nap', [['3/16″ to 1/4″', 'Very smooth: doors, cabinets'], ['3/8″', 'Smooth walls and ceilings'], ['1/2″', 'Light texture, most walls'], ['3/4″ to 1″', 'Rough: brick, stucco, decks']]], ['Brushes', [['Angled sash 2″', 'Cutting in, trim'], ['Flat 3″ to 4″', 'Big flat areas'], ['Synthetic', 'Water-based (latex) paint'], ['Natural bristle', 'Oil-based paint and stain'], ['Foam', 'Small touch-ups, crafts']]]]);
  G('wallanchors', 'Wall Anchors', 'hammer', Z.b, 'No stud? Use a toggle bolt.', 'Which anchor to use to hang things on drywall, plaster or brick.',
    'A stud is always strongest. Check the weight rating on the pack.', [['Drywall', [['Plastic expansion', 'Light: up to 10 lb'], ['Self-drilling (threaded)', 'Medium: 25 to 50 lb'], ['Molly bolt', 'Medium-heavy: 25 to 50 lb'], ['Toggle bolt', 'Heavy: 50 to 100 lb+'], ['Adhesive strips', 'Very light, renters']]], ['Masonry', [['Plastic plug + screw', 'Light to medium'], ['Sleeve anchor', 'Heavy']]]]);
  G('outlettypes', 'Outlet Types', 'zap', Z.r, 'GFCI near water.', 'The kinds of electrical outlets and where each is used.',
    'Hire an electrician if you’re not sure.', [['Types', [['Standard 15 A', 'Most rooms'], ['20 A (T-slot)', 'Kitchens, garages'], ['GFCI (test/reset buttons)', 'Bathrooms, kitchens, outdoors, garages'], ['AFCI', 'Prevents fires from bad wiring; bedrooms'], ['USB outlet', 'Built-in charging'], ['Tamper-resistant', 'Required in new homes; child safety'], ['240 V', 'Dryers, ovens, EV chargers']]], ['If it stops working', [['Press reset', 'On the nearest GFCI'], ['Check the breaker', '']]]]);
  G('bulbshapes', 'Bulb Shapes and Bases', 'lightbulb', Z.y, 'E26: the normal US screw base.', 'Light bulb shape codes and base sizes, so you buy the right one.',
    '', [['Bases', [['E26 / E27', 'Standard screw (US / Europe)'], ['E12 / E14', 'Candelabra, small screw'], ['GU10', 'Twist-and-lock spotlight'], ['GU5.3 / MR16', 'Two pins, low voltage spotlight'], ['B22', 'Bayonet (UK)'], ['G9', 'Small loop pins']]], ['Shapes', [['A19', 'Classic bulb'], ['BR30', 'Recessed cans'], ['PAR38', 'Outdoor floodlight'], ['G25', 'Globe, bathroom vanity'], ['B11 / C7', 'Candle, chandelier']]]]);
  G('lightkelvin', 'Light Colour Temperature', 'sun', Z.o, '2700K: warm, cosy.', 'What the K number on a bulb means and which to use where.',
    '', [['Kelvin', [['2200 to 2700K', 'Warm white; living rooms, bedrooms'], ['3000K', 'Soft white; kitchens, bathrooms'], ['3500 to 4000K', 'Neutral; offices, garages'], ['5000K', 'Daylight; workshops, reading'], ['6500K', 'Cool blue; tasks, display']]], ['Tip', [['Same K in one room', 'Mixed colours look odd'], ['CRI 90+', 'Colours look truer']]]]);
  G('mervratings', 'Air Filter Ratings', 'leaf', Z.g, 'MERV 8 to 11 for most homes.', 'What MERV, MPR and FPR numbers on furnace filters mean.',
    'Higher isn’t always better; very dense filters can strain older systems.', [['MERV', [['1 to 4', 'Basic, dust and lint'], ['5 to 8', 'Good: pollen, mould, pet hair'], ['9 to 12', 'Better: fine dust, some smoke'], ['13 to 16', 'Best for home: allergies, smoke, bacteria']]], ['Roughly the same', [['MERV 8', 'MPR 600, FPR 5'], ['MERV 11', 'MPR 1000, FPR 7'], ['MERV 13', 'MPR 1500 to 1900, FPR 10']]], ['Change', [['Every 1 to 3 months', 'Monthly with pets']]]]);
  G('tyresidewall', 'Reading a Tire Sidewall', 'car', Z.k, '225/45R17 94V explained.', 'What the numbers and letters on a tire mean, including its age.',
    'Replace tires older than about 6 to 10 years even with tread left.', [['225/45R17 94V', [['225', 'Width in mm'], ['45', 'Sidewall height, % of width'], ['R', 'Radial'], ['17', 'Wheel size in inches'], ['94', 'Load index (1,477 lb per tyre)'], ['V', 'Speed rating (149 mph)']]], ['Other marks', [['DOT …2324', 'Made week 23 of 2024'], ['M+S', 'Mud and snow'], ['Mountain snowflake', 'Proper winter tyre'], ['Treadwear 500', 'Higher lasts longer']]]]);
  G('oilgrades', 'Motor Oil Grades', 'car', Z.am, '5W-30: thin when cold.', 'What oil numbers like 0W-20 and 5W-30 mean.',
    'Use what your owner’s manual says.', [['5W-30', [['5W', 'How it flows when cold (lower = thinner, W = winter)'], ['30', 'Thickness at engine temperature']]], ['Types', [['Conventional', 'Cheapest, shorter intervals'], ['Synthetic blend', 'Middle ground'], ['Full synthetic', 'Lasts longer, better in extremes'], ['High mileage', 'For engines over 75,000 miles']]], ['Change', [['Most modern cars', 'Every 5,000 to 10,000 miles or as the car says']]]]);
  G('wifiversions', 'Wi-Fi Versions', 'zap', Z.v, 'Wi-Fi 6 = 802.11ax.', 'What the Wi-Fi numbers mean and which is faster.',
    'Your speed is limited by the slowest of router, device and internet plan.', [['Versions', [['Wi-Fi 4 (802.11n)', '2009; up to 600 Mbps'], ['Wi-Fi 5 (802.11ac)', '2014; up to 3.5 Gbps'], ['Wi-Fi 6 (802.11ax)', '2019; better in busy homes'], ['Wi-Fi 6E', 'Adds the 6 GHz band'], ['Wi-Fi 7 (802.11be)', '2024; fastest, lowest lag']]], ['Bands', [['2.4 GHz', 'Longer range, slower'], ['5 GHz', 'Faster, shorter range'], ['6 GHz', 'Fastest, shortest range']]]]);

  C('bluetoothfix', 'Bluetooth Won’t Connect', 'headphones', Z.b, 'Forget it and pair again.', 'Steps when headphones, speakers or the car won’t connect.',
    '', [['Try', ['Toggle Bluetooth off and on', 'Make sure the device is charged', 'Put it in pairing mode', 'Move closer, away from other devices', 'Disconnect it from other phones or laptops', 'Forget the device and pair again', 'Restart the phone', 'Reset the headphones or speaker (check the manual)', 'Update the phone software']]]);
  C('newtvsetup', 'New TV Setup', 'tv', Z.k, 'Turn off motion smoothing.', 'Steps to set up a new TV and make the picture look right.',
    '', [['Set up', ['Mount or place at eye level', 'Connect to Wi-Fi', 'Install software updates', 'Sign in to streaming apps', 'Connect soundbar (HDMI ARC/eARC)']], ['Picture', ['Choose Movie, Cinema or Filmmaker mode', 'Turn off motion smoothing', 'Turn off energy saving if too dim', 'Set game mode on the console input']], ['Tidy', ['Label HDMI inputs', 'Hide cables', 'Register the warranty', 'Save the receipt']]]);

  return list;
}
