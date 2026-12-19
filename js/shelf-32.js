// Shelf, part thirty-two: handy tools (more calculators, references and text tools).
import { ref } from './engines.js';
import { shelfOf, f, o, R, M, calc, DATE } from './kit.js';

export function shelf32(doc) {
  const { list, A: A0 } = shelfOf(doc);
  const A = (key, name, icon, color, blurb, about, tags, parts) => A0(key, 'tools', name, icon, color, blurb, about, tags, parts);
  const G = (key, name, icon, color, blurb, about, tags, sub, sections, note) => A(key, name, icon, color, blurb, about, tags, ref({ title: name, sub, sections, note }));
  const TA = 'textarea{width:100%;min-height:150px;font:inherit;font-size:16px;padding:12px;border:0;border-radius:4px;background:var(--card);color:var(--fg);box-shadow:inset 0 -1px 0 var(--rule);margin-top:10px;box-sizing:border-box}';

  A('bricks', 'Brick Calculator', 'layout-grid', '#d93f4c', '100 sq ft: about 690 bricks.',
    'How many bricks or pavers for a wall or patio, with mortar bags.',
    'brick calculator pavers wall patio how many bricks mortar',
    calc('bricks', 'Brick Calculator', 'Standard bricks with 3/8 in joints. Plus 5–10% waste.',
      f('a', 'Area (sq ft)', 100) + f('k', 'Type', '', o([['6.9', 'Standard brick (wall)'], ['4.5', '4 × 8 in paver'], ['1', '12 × 12 in paver']])),
      R('m', 'Mortar (80 lb bags)') + M('n', 'Bricks'),
      `function go() { const n = Math.ceil(v('a') * +$('k').value * 1.05); put('n', n.toLocaleString()); put('m', $('k').value === '6.9' ? Math.ceil(n / 40) + ' bags' : 'Not needed (sand-set)'); }`));

  A('grassseed', 'Grass Seed', 'sprout', '#3f7d3a', '5,000 sq ft: 20 lb of seed.',
    'How much grass seed for a new lawn or for overseeding.',
    'grass seed calculator lawn pounds overseed new lawn square feet',
    calc('grassseed', 'Grass Seed', 'Check your seed bag’s own rate.',
      f('a', 'Lawn area (sq ft)', 5000) + f('k', 'Job', '', o([['4', 'New lawn'], ['2', 'Overseeding']])),
      M('lb', 'Seed'),
      `function go() { put('lb', num((v('a') / 1000) * +$('k').value, 1) + ' lb'); }`));

  A('dimweight', 'Shipping Box Weight', 'package', '#7c5a3a', 'Billed as 12 lb, not 4.',
    'Carriers charge by the larger of the real weight and the box’s size (dimensional weight). See which you’ll pay for.',
    'dimensional weight shipping box size billed weight ups fedex divisor',
    calc('dimweight', 'Shipping Box Weight', 'Using the common 139 divisor (inches, pounds).',
      f('l', 'Length (in)', 16) + f('w', 'Width (in)', 12) + f('h', 'Height (in)', 8) + f('wt', 'Actual weight (lb)', 4),
      R('dw', 'Dimensional weight') + M('b', 'Billed as'),
      `function go() { const dw = Math.ceil((v('l') * v('w') * v('h')) / 139); put('dw', dw + ' lb'); put('b', Math.max(dw, Math.ceil(v('wt'))) + ' lb'); }`));

  A('dewpoint', 'Dew Point', 'droplet', '#0e7490', '75°F, 60% humidity: dew point 60°F.',
    'Dew point from temperature and humidity. Over 65°F feels muggy.',
    'dew point calculator humidity temperature muggy comfort',
    calc('dewpoint', 'Dew Point', '',
      f('t', 'Temperature (°F)', 75) + f('h', 'Humidity (%)', 60),
      R('feel', 'Feels') + M('d', 'Dew point'),
      `function go() { const c = (v('t') - 32) * 5 / 9, a = 17.27, b = 237.7, g = (a * c) / (b + c) + Math.log(Math.max(1, v('h')) / 100), dc = (b * g) / (a - g), df = dc * 9 / 5 + 32;
  put('d', num(df, 0) + '°F (' + num(dc, 0) + '°C)'); put('feel', df < 55 ? 'Dry and comfortable' : df < 65 ? 'A bit sticky' : df < 70 ? 'Muggy' : 'Oppressive'); }`));

  A('boilingpoint', 'Boiling Point at Altitude', 'mountain', '#6550e8', 'Denver: water boils at 202°F.',
    'The temperature water boils at your altitude, which changes cooking times.',
    'boiling point altitude elevation water temperature high altitude cooking',
    calc('boilingpoint', 'Boiling Point at Altitude', '',
      f('e', 'Elevation (ft)', 5280, undefined, true),
      R('c', 'In Celsius') + M('f', 'Water boils at'),
      `function go() { const f = 212 - v('e') / 500; put('f', num(f, 1) + '°F'); put('c', num((f - 32) * 5 / 9, 1) + '°C'); }`));

  A('sunrise', 'Sunrise and Sunset', 'sun', '#ea7a24', 'Sunrise 7:16, sunset 4:32.',
    'Sunrise, sunset and day length for any place and date, from its latitude and longitude. Times show in your phone’s time zone.',
    'sunrise sunset times day length latitude longitude daylight golden hour',
    calc('sunrise', 'Sunrise and Sunset', 'Search your town’s coordinates. West and south are negative.',
      f('la', 'Latitude', 40.71) + f('lo', 'Longitude', -74.01) + f('d', 'Date', '', DATE, true),
      R('up', 'Sunrise') + R('dn', 'Sunset') + R('gh', 'Golden hour starts') + M('len', 'Day length'),
      `function go() { const d = $('d').value ? toDate($('d').value) : new Date(), y = d.getFullYear(), N = Math.round((Date.UTC(y, d.getMonth(), d.getDate()) - Date.UTC(y, 0, 0)) / 864e5), R = Math.PI / 180, lat = v('la'), lo = parseFloat($('lo').value) || 0, lh = lo / 15;
  const sun = (rise) => { const t = N + ((rise ? 6 : 18) - lh) / 24, Mm = 0.9856 * t - 3.289; let L = (Mm + 1.916 * Math.sin(Mm * R) + 0.02 * Math.sin(2 * Mm * R) + 282.634 + 360) % 360;
    let RA = (Math.atan(0.91764 * Math.tan(L * R)) / R + 360) % 360; RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    const sd = 0.39782 * Math.sin(L * R), cd = Math.cos(Math.asin(sd)), ch = (Math.cos(90.833 * R) - sd * Math.sin(lat * R)) / (cd * Math.cos(lat * R)); if (ch > 1 || ch < -1) return null;
    const H = (rise ? 360 - Math.acos(ch) / R : Math.acos(ch) / R) / 15, T = H + RA - 0.06571 * t - 6.622; return (((T - lh) % 24) + 24) % 24; };
  const at = (u) => new Date(Date.UTC(y, d.getMonth(), d.getDate()) + u * 36e5), tm = (x) => x.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const a = sun(true), b = sun(false); if (a == null || b == null) { put('up', '–'); put('dn', '–'); put('gh', '–'); put('len', 'No sunrise or sunset that day'); return; }
  let up = at(a), dn = at(b); if (dn < up) dn = new Date(+dn + 864e5); put('up', tm(up)); put('dn', tm(dn)); put('gh', tm(new Date(+dn - 36e5))); const m = Math.round((dn - up) / 6e4); put('len', Math.floor(m / 60) + ' h ' + (m % 60) + ' min'); }`));

  A('distancelatlon', 'Distance Between Places', 'map-pin', '#2f6fe4', 'New York to London: 3,459 miles.',
    'The straight-line (as the crow flies) distance between two places from their coordinates.',
    'distance between two places coordinates latitude longitude as the crow flies haversine',
    calc('distancelatlon', 'Distance Between Places', 'West and south are negative.',
      f('a', 'From latitude', 40.71) + f('b', 'From longitude', -74.01) + f('c', 'To latitude', 51.51) + f('d', 'To longitude', -0.13),
      R('km', 'Kilometres') + M('mi', 'Miles'),
      `function go() { const R = Math.PI / 180, p = (id) => parseFloat($(id).value) || 0; const la1 = p('a') * R, la2 = p('c') * R, dl = (p('d') - p('b')) * R, dp = la2 - la1;
  const h = Math.sin(dp / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dl / 2) ** 2, km = 2 * 6371 * Math.asin(Math.sqrt(h)); put('km', num(km, 0)); put('mi', num(km / 1.60934, 0)); }`));

  A('coords', 'Coordinates Converter', 'compass', '#0f8a7e', '40.7128° is 40° 42′ 46″.',
    'Convert map coordinates between decimal degrees and degrees, minutes and seconds.',
    'coordinates converter decimal degrees dms minutes seconds gps latitude longitude',
    calc('coords', 'Coordinates Converter', '',
      f('x', 'Decimal degrees', 40.7128) + f('d', 'Or degrees', '') + f('m', 'Minutes', '') + f('s', 'Seconds', ''),
      R('dec', 'Degrees, minutes, seconds → decimal') + M('dms', 'Decimal → degrees, minutes, seconds'),
      `function go() { const x = parseFloat($('x').value); if (!isNaN(x)) { const a = Math.abs(x), D = Math.floor(a), m = Math.floor((a - D) * 60), s = ((a - D) * 60 - m) * 60; put('dms', (x < 0 ? '−' : '') + D + '° ' + m + '′ ' + num(s, 1) + '″'); } else put('dms', '–');
  const d = parseFloat($('d').value); put('dec', isNaN(d) ? '–' : num((d < 0 ? -1 : 1) * (Math.abs(d) + v('m') / 60 + v('s') / 3600), 6) + '°'); }`));

  A('odds', 'Odds Calculator', 'dice-5', '#c2417a', '1 in 6, 10 tries: 84% chance.',
    'The chance something happens at least once if you try several times.',
    'odds probability chance at least once tries calculator percent',
    calc('odds', 'Odds Calculator', '',
      f('a', 'Chance each time: 1 in', 6) + f('n', 'Tries', 10),
      R('each', 'Each time') + R('never', 'Never happens') + M('p', 'At least once'),
      `function go() { const p = v('a') ? 1 / v('a') : 0, q = Math.pow(1 - p, v('n')); put('each', num(p * 100, 2) + '%'); put('never', num(q * 100, 2) + '%'); put('p', num((1 - q) * 100, 2) + '%'); }`));

  A('planetweight', 'Weight on Other Planets', 'globe', '#6550e8', '150 lb on Earth, 25 on the Moon.',
    'What you’d weigh on the Moon and the other planets.',
    'weight on other planets moon mars jupiter gravity kids space',
    calc('planetweight', 'Weight on Other Planets', '',
      f('w', 'Weight on Earth', 150, undefined, true),
      R('mo', 'Moon') + R('me', 'Mercury') + R('ve', 'Venus') + R('ma', 'Mars') + R('ju', 'Jupiter') + R('sa', 'Saturn') + R('ur', 'Uranus') + R('ne', 'Neptune'),
      `function go() { const G = { mo: 0.165, me: 0.378, ve: 0.907, ma: 0.377, ju: 2.36, sa: 0.916, ur: 0.889, ne: 1.12 }; Object.keys(G).forEach((k) => put(k, num(v('w') * G[k], 1))); }`));

  G('wiregauge', 'Wire Gauge Guide', 'zap', '#ca8a04', '15 A circuit: 14-gauge wire.',
    'Which wire gauge goes with which breaker, and extension cord sizes.',
    'wire gauge awg breaker amps extension cord size guide electrical',
    'Copper house wiring. Ask an electrician.', [
      ['House wiring', [['14 AWG', '15 A breaker'], ['12 AWG', '20 A breaker'], ['10 AWG', '30 A breaker'], ['8 AWG', '40 A breaker'], ['6 AWG', '55 A breaker']]],
      ['Extension cords (up to 50 ft)', [['16 AWG', 'Up to 10 A: lamps, chargers'], ['14 AWG', 'Up to 13 A: tools'], ['12 AWG', 'Up to 15 A: heaters, saws']]]],
    'Lower gauge numbers are thicker wire. Electrical work may need a licensed electrician.');

  G('appliancewatts', 'Appliance Wattage', 'zap', '#23201b', 'Space heater: 1,500 W.',
    'Typical power use of household appliances, for planning circuits, generators and bills.',
    'appliance wattage power usage watts fridge microwave heater hair dryer',
    'Typical running watts.', [
      ['Kitchen', [['Fridge', '150–800 W'], ['Microwave', '1,000–1,500 W'], ['Toaster', '800–1,500 W'], ['Coffee maker', '800–1,200 W'], ['Dishwasher', '1,200–2,400 W']]],
      ['Home', [['Space heater', '1,500 W'], ['Hair dryer', '1,200–1,875 W'], ['Window AC', '500–1,500 W'], ['TV', '50–200 W'], ['Laptop', '50–100 W'], ['LED bulb', '8–12 W'], ['Washer', '400–1,300 W'], ['Electric dryer', '2,000–5,000 W']]]]);

  G('envelopesizes', 'Envelope Sizes', 'mail', '#2f6fe4', '#10: the standard business envelope.',
    'Common envelope sizes and what fits in each.',
    'envelope sizes #10 a7 a2 c4 c5 dl card letter fits',
    'US and international.', [
      ['US', [['#10', '4⅛ × 9½ in · letter folded in three'], ['A2', '4⅜ × 5¾ in · small cards'], ['A7', '5¼ × 7¼ in · 5 × 7 cards'], ['#9', 'Fits inside #10 · reply envelope'], ['9 × 12', 'Flat letter-size paper']]],
      ['International', [['DL', '110 × 220 mm · A4 folded in three'], ['C6', '114 × 162 mm · A4 folded in four'], ['C5', '162 × 229 mm · A4 folded once'], ['C4', '229 × 324 mm · A4 flat']]]]);

  G('wrenchsizes', 'Wrench Sizes', 'wrench', '#7c5a3a', '½ in is about 13 mm.',
    'Close matches between inch (SAE) and metric wrench and socket sizes.',
    'wrench sizes socket sae metric conversion inch mm equivalent',
    'Inch · nearest metric.', [
      ['Sizes', [['¼ in', '6–7 mm'], ['5/16 in', '8 mm'], ['⅜ in', '10 mm (close)'], ['7/16 in', '11 mm'], ['½ in', '13 mm'], ['9/16 in', '14 mm'], ['⅝ in', '16 mm'], ['11/16 in', '17–18 mm'], ['¾ in', '19 mm (exact)'], ['13/16 in', '21 mm'], ['⅞ in', '22 mm']]]],
    'Close isn’t exact. Use the right one on tight bolts to avoid rounding them.');

  G('pilotholes', 'Pilot Hole Sizes', 'hammer', '#b45309', '#8 screw in softwood: 3/32 in.',
    'Drill bit sizes for pilot holes, by screw size and wood.',
    'pilot hole size drill bit screw size softwood hardwood chart',
    'Screw · softwood · hardwood.', [
      ['Wood screws', [['#4', '1/16 · 5/64 in'], ['#6', '5/64 · 3/32 in'], ['#8', '3/32 · 7/64 in'], ['#10', '7/64 · 1/8 in'], ['#12', '1/8 · 9/64 in']]],
      ['Tip', [['Rule of thumb', 'Bit the size of the screw’s core, not the threads']]]]);

  G('nailsizes', 'Nail Sizes', 'hammer', '#23201b', '16d is 3½ inches.',
    'What the “penny” sizes of nails mean in inches, and what each is for.',
    'nail sizes penny d inches length framing finish common',
    'Penny size · length · use.', [
      ['Nails', [['2d', '1 in · small trim'], ['4d', '1½ in · thin trim'], ['6d', '2 in · trim, light framing'], ['8d', '2½ in · sheathing, subfloor'], ['10d', '3 in · framing'], ['16d', '3½ in · framing'], ['20d', '4 in · heavy framing']]]]);

  G('sandpaper', 'Sandpaper Grits', 'layout-grid', '#ca8a04', 'Finish with 220.',
    'Which sandpaper grit to use for each job.',
    'sandpaper grit guide coarse fine 80 120 220 sanding wood paint',
    'Lower is rougher.', [
      ['Grits', [['40–60', 'Heavy removal, stripping paint'], ['80–120', 'Smoothing, removing marks'], ['150–180', 'Before stain or paint'], ['220–240', 'Between coats, final finish'], ['320–600', 'Super-fine finishing, polishing']]]]);

  G('needlesizes', 'Needle and Hook Sizes', 'scissors', '#c2417a', 'US 8 needle is 5 mm.',
    'Knitting needle and crochet hook sizes in US and metric.',
    'knitting needle sizes crochet hook sizes us metric mm conversion chart',
    'US · metric.', [
      ['Knitting needles', [['US 3', '3.25 mm'], ['US 4', '3.5 mm'], ['US 6', '4 mm'], ['US 7', '4.5 mm'], ['US 8', '5 mm'], ['US 9', '5.5 mm'], ['US 10', '6 mm'], ['US 11', '8 mm'], ['US 13', '9 mm']]],
      ['Crochet hooks', [['E-4', '3.5 mm'], ['G-6', '4 mm'], ['H-8', '5 mm'], ['I-9', '5.5 mm'], ['J-10', '6 mm'], ['K-10½', '6.5 mm']]]]);

  G('braille', 'Braille Alphabet', 'hash', '#4338ca', 'A is dot 1.',
    'The braille alphabet by dot numbers. Dots 1-2-3 go down the left, 4-5-6 down the right.',
    'braille alphabet dots letters chart learn',
    'Dots 1-2-3 left column, 4-5-6 right.', [
      ['A–J', [['A', '1'], ['B', '1 2'], ['C', '1 4'], ['D', '1 4 5'], ['E', '1 5'], ['F', '1 2 4'], ['G', '1 2 4 5'], ['H', '1 2 5'], ['I', '2 4'], ['J', '2 4 5']]],
      ['K–T (add dot 3)', [['K', '1 3'], ['L', '1 2 3'], ['M', '1 3 4'], ['N', '1 3 4 5'], ['O', '1 3 5'], ['P', '1 2 3 4'], ['Q', '1 2 3 4 5'], ['R', '1 2 3 5'], ['S', '2 3 4'], ['T', '2 3 4 5']]],
      ['U–Z (add dots 3 and 6)', [['U', '1 3 6'], ['V', '1 2 3 6'], ['W', '2 4 5 6'], ['X', '1 3 4 6'], ['Y', '1 3 4 5 6'], ['Z', '1 3 5 6']]]]);

  G('greek', 'Greek Alphabet', 'languages', '#0e7490', 'Δ is delta.',
    'The Greek letters, capital and small, with their names. Handy for maths, science and fraternities.',
    'greek alphabet letters alpha beta gamma delta names symbols',
    'Capital, small · name.', [
      ['Letters', [['Α α', 'alpha'], ['Β β', 'beta'], ['Γ γ', 'gamma'], ['Δ δ', 'delta'], ['Ε ε', 'epsilon'], ['Ζ ζ', 'zeta'], ['Η η', 'eta'], ['Θ θ', 'theta'], ['Ι ι', 'iota'], ['Κ κ', 'kappa'], ['Λ λ', 'lambda'], ['Μ μ', 'mu'], ['Ν ν', 'nu'], ['Ξ ξ', 'xi'], ['Ο ο', 'omicron'], ['Π π', 'pi'], ['Ρ ρ', 'rho'], ['Σ σ', 'sigma'], ['Τ τ', 'tau'], ['Υ υ', 'upsilon'], ['Φ φ', 'phi'], ['Χ χ', 'chi'], ['Ψ ψ', 'psi'], ['Ω ω', 'omega']]]]);

  G('shortcuts', 'Keyboard Shortcuts', 'layout-grid', '#23201b', 'Undo: Cmd-Z or Ctrl-Z.',
    'The keyboard shortcuts everyone should know, for Mac and Windows.',
    'keyboard shortcuts mac windows copy paste undo screenshot cmd ctrl',
    'Mac · Windows.', [
      ['Everyday', [['Copy / paste', '⌘C ⌘V · Ctrl+C Ctrl+V'], ['Undo / redo', '⌘Z ⇧⌘Z · Ctrl+Z Ctrl+Y'], ['Select all', '⌘A · Ctrl+A'], ['Find', '⌘F · Ctrl+F'], ['Save', '⌘S · Ctrl+S']]],
      ['Handy', [['Screenshot', '⇧⌘4 · Win+Shift+S'], ['Switch apps', '⌘Tab · Alt+Tab'], ['Reopen closed tab', '⇧⌘T · Ctrl+Shift+T'], ['Lock screen', '⌃⌘Q · Win+L'], ['Emoji picker', '⌃⌘Space · Win+.']]]]);

  G('metricprefixes', 'Metric Prefixes', 'ruler', '#3f7d3a', 'Kilo is a thousand.',
    'What kilo, mega, milli and the other metric prefixes mean.',
    'metric prefixes kilo mega giga milli micro nano meaning',
    'Prefix · symbol · times.', [
      ['Big', [['tera', 'T · 1,000,000,000,000'], ['giga', 'G · 1,000,000,000'], ['mega', 'M · 1,000,000'], ['kilo', 'k · 1,000'], ['hecto', 'h · 100'], ['deca', 'da · 10']]],
      ['Small', [['deci', 'd · 0.1'], ['centi', 'c · 0.01'], ['milli', 'm · 0.001'], ['micro', 'µ · 0.000001'], ['nano', 'n · 0.000000001']]]]);

  G('bignumbers', 'Big Numbers', 'hash', '#6550e8', 'A billion has 9 zeros.',
    'Names of big numbers and how many zeros they have.',
    'big numbers names million billion trillion zeros how many',
    'US names.', [
      ['Numbers', [['Thousand', '3 zeros'], ['Million', '6 zeros'], ['Billion', '9 zeros'], ['Trillion', '12 zeros'], ['Quadrillion', '15 zeros'], ['Quintillion', '18 zeros'], ['Googol', '100 zeros']]],
      ['To picture it', [['A million seconds', 'About 11½ days'], ['A billion seconds', 'About 31½ years']]]]);

  G('elements', 'Element Symbols', 'sparkles', '#d93f4c', 'Au is gold.',
    'Common chemical elements and their symbols.',
    'element symbols periodic table chemistry gold silver iron atomic number',
    'Symbol · element · atomic number.', [
      ['First 20', [['H', 'Hydrogen · 1'], ['He', 'Helium · 2'], ['Li', 'Lithium · 3'], ['Be', 'Beryllium · 4'], ['B', 'Boron · 5'], ['C', 'Carbon · 6'], ['N', 'Nitrogen · 7'], ['O', 'Oxygen · 8'], ['F', 'Fluorine · 9'], ['Ne', 'Neon · 10'], ['Na', 'Sodium · 11'], ['Mg', 'Magnesium · 12'], ['Al', 'Aluminium · 13'], ['Si', 'Silicon · 14'], ['P', 'Phosphorus · 15'], ['S', 'Sulfur · 16'], ['Cl', 'Chlorine · 17'], ['Ar', 'Argon · 18'], ['K', 'Potassium · 19'], ['Ca', 'Calcium · 20']]],
      ['Others you hear about', [['Fe', 'Iron · 26'], ['Cu', 'Copper · 29'], ['Zn', 'Zinc · 30'], ['Ag', 'Silver · 47'], ['Sn', 'Tin · 50'], ['Pt', 'Platinum · 78'], ['Au', 'Gold · 79'], ['Hg', 'Mercury · 80'], ['Pb', 'Lead · 82'], ['U', 'Uranium · 92']]]]);

  A('timeschart', 'Times Table Chart', 'layout-grid', '#ca8a04', 'Tap 7 and 8: 56.',
    'A 12 × 12 times table. Tap a square to light up its row and column.',
    'times table chart multiplication grid 12x12 kids maths',
    {
      css: '#t{display:grid;grid-template-columns:repeat(13,1fr);gap:2px;margin-top:14px;font-size:13px;text-align:center}#t span{padding:7px 0;border-radius:3px;background:var(--card)}#t .h{font-weight:700;background:rgba(35,32,27,.08)}#t .l{background:rgba(202,138,4,.2)}#t .on{background:var(--accent);color:#fff;font-weight:700}.big{text-align:center;font:600 26px var(--serif);margin-top:12px;min-height:34px}',
      body: '<h1>Times Table Chart</h1><div class="big" id="r">Tap a square</div><div id="t"></div>',
      js: `let h = '<span class="h">×</span>'; for (let c = 1; c <= 12; c++) h += '<span class="h">' + c + '</span>';
for (let r = 1; r <= 12; r++) { h += '<span class="h">' + r + '</span>'; for (let c = 1; c <= 12; c++) h += '<span data-r="' + r + '" data-c="' + c + '">' + r * c + '</span>'; } $('t').innerHTML = h;
$('t').onclick = (e) => { const d = e.target.dataset; if (!d.r) return; document.querySelectorAll('#t span[data-r]').forEach((x) => { x.className = x === e.target ? 'on' : x.dataset.r === d.r || x.dataset.c === d.c ? 'l' : ''; }); $('r').textContent = d.r + ' × ' + d.c + ' = ' + d.r * d.c; };`,
    });

  A('randomorder', 'Random Order', 'repeat', '#c2417a', 'Who goes first? Sam, then Jo…',
    'Put a list of names in a random order: turns, presentations, chores.',
    'random order shuffle names list turn order who goes first',
    {
      css: TA + '.ol{margin-top:14px;padding:12px 16px 12px 36px}.ol li{padding:6px 0;font-size:18px}',
      body: '<h1>Random Order</h1><div class="mute">One name per line.</div><textarea id="n"></textarea><button class="primary" id="go" style="width:100%;margin-top:10px">Shuffle</button><ol class="card ol" id="out"></ol>',
      js: `$('n').value = load('randomorder', 'Sam\\nJo\\nAlex\\nPriya'); $('n').oninput = () => keep('randomorder', $('n').value);
$('go').onclick = () => { const a = $('n').value.split('\\n').map((x) => x.trim()).filter(Boolean); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } $('out').innerHTML = a.map((x) => '<li>' + esc(x) + '</li>').join(''); };`,
    });

  A('yesno', 'Yes or No', 'sparkles', '#0f8a7e', 'Ask, then tap.',
    'Can’t decide? Ask a yes-or-no question and tap for an answer.',
    'yes or no decision maker random answer coin flip choice',
    {
      css: '.big{text-align:center;padding:50px 16px;margin-top:16px}.big b{display:block;font:600 72px/1 var(--serif)}',
      body: '<h1>Yes or No</h1><div class="mute">Think of a question, then tap.</div><div class="card big"><b id="a">?</b></div><button class="primary" id="go" style="width:100%;margin-top:14px">Answer me</button>',
      js: `$('go').onclick = () => { $('a').textContent = '…'; setTimeout(() => ($('a').textContent = Math.random() < 0.5 ? 'Yes' : 'No'), 400); };`,
    });

  A('typingtest', 'Typing Speed Test', 'zap', '#2f6fe4', '62 words a minute, 97% accurate.',
    'Type the sentence as fast as you can to see your words per minute and accuracy.',
    'typing speed test wpm words per minute accuracy keyboard practice',
    {
      css: TA + '.q{padding:14px 16px;margin-top:12px;font:500 18px/1.5 var(--serif)}.res2{text-align:center;font:600 22px var(--serif);margin-top:12px;min-height:30px}textarea{min-height:110px}',
      body: '<h1>Typing Speed Test</h1><div class="mute" id="best"></div><div class="card q" id="q"></div><textarea id="t" placeholder="Start typing here…" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div class="res2" id="r"></div><button id="nw" style="width:100%;margin-top:10px">New sentence</button>',
      js: `const Q = ['The quick brown fox jumps over the lazy dog near the river bank.', 'A good cup of coffee makes a slow morning feel much brighter.', 'Pack an umbrella, a snack and a book before you leave for the trip.', 'Every small step forward still counts as real progress.', 'The library opens at nine and closes early on Sundays.', 'Practice a little each day and your typing will get faster.'];
let s = load('typingtest', { best: 0 }), q, st = 0, done = false;
function nw() { q = Q[Math.floor(Math.random() * Q.length)]; $('q').textContent = q; $('t').value = ''; $('r').textContent = ''; st = 0; done = false; $('best').textContent = s.best ? 'Best: ' + s.best + ' wpm' : ''; }
$('t').oninput = () => { if (done) return; const t = $('t').value; if (!st) st = Date.now(); if (t.length >= q.length) { done = true; const min = (Date.now() - st) / 60000; let ok = 0; for (let i = 0; i < q.length; i++) if (t[i] === q[i]) ok++; const wpm = Math.round(q.length / 5 / min), acc = Math.round((ok / q.length) * 100);
  $('r').textContent = wpm + ' wpm · ' + acc + '% accurate'; if (acc >= 90 && wpm > s.best) { s.best = wpm; keep('typingtest', s); } } };
$('nw').onclick = nw; nw();`,
    });

  A('removedupes', 'Remove Duplicates', 'list-checks', '#4338ca', '48 lines, 31 unique.',
    'Paste a list and get it back with duplicate lines removed, optionally sorted.',
    'remove duplicates list unique lines dedupe text tool sort',
    {
      css: TA + '.row{display:flex;gap:8px;margin-top:10px;align-items:center}.row label{flex:1;font-size:15px}',
      body: '<h1>Remove Duplicates</h1><div class="mute">One item per line.</div><textarea id="in" placeholder="Paste your list"></textarea><div class="row"><label><input type="checkbox" id="ci" checked> Ignore capitals</label><label><input type="checkbox" id="so"> Sort A–Z</label></div><div class="mute" id="c" style="margin-top:10px"></div><textarea id="out" readonly></textarea>',
      js: `function go() { const seen = new Set(), out = []; $('in').value.split('\\n').map((x) => x.trim()).filter(Boolean).forEach((x) => { const k = $('ci').checked ? x.toLowerCase() : x; if (!seen.has(k)) { seen.add(k); out.push(x); } });
  if ($('so').checked) out.sort((a, b) => a.localeCompare(b)); const n = $('in').value.split('\\n').filter((x) => x.trim()).length; $('c').textContent = n + ' lines, ' + out.length + ' unique'; $('out').value = out.join('\\n'); }
['in', 'ci', 'so'].forEach((id) => ($(id).oninput = $(id).onchange = go)); go();`,
    });

  A('findreplace', 'Find and Replace', 'pencil', '#7c5a3a', 'Swap every “Mon” for “Monday”.',
    'Paste text, then replace every match of a word or phrase.',
    'find and replace text tool words swap edit bulk',
    {
      css: TA + '.fr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.fr input{min-width:0}',
      body: '<h1>Find and Replace</h1><textarea id="in" placeholder="Paste your text"></textarea><div class="fr"><input id="f" placeholder="Find"><input id="r" placeholder="Replace with"></div><div class="mute" id="c" style="margin-top:10px"></div><textarea id="out" readonly></textarea>',
      js: `function go() { const t = $('in').value, f = $('f').value; if (!f) { $('out').value = t; $('c').textContent = ''; return; } const parts = t.split(f); $('c').textContent = (parts.length - 1) + ' replaced'; $('out').value = parts.join($('r').value); }
['in', 'f', 'r'].forEach((id) => ($(id).oninput = go)); go();`,
    });

  A('scratchpad', 'Scratch Pad', 'sticky-note', '#ca8a04', 'Jot it down, it’s saved.',
    'A plain page for quick notes, numbers and phone numbers. Saves as you type.',
    'scratch pad quick notes jot down text saved notepad',
    {
      css: TA + 'textarea{min-height:60vh}',
      body: '<h1>Scratch Pad</h1><div class="mute" id="c">Saves as you type.</div><textarea id="t" placeholder="Type anything…"></textarea><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `$('t').value = load('scratchpad', ''); const cnt = () => ($('c').textContent = 'Saves as you type · ' + ($('t').value.trim() ? $('t').value.trim().split(/\\s+/).length : 0) + ' words');
$('t').oninput = () => { keep('scratchpad', $('t').value); cnt(); }; $('clr').onclick = () => { if (confirm('Clear the scratch pad?')) { $('t').value = ''; keep('scratchpad', ''); cnt(); } }; cnt();`,
    });

  A('addingmachine', 'Adding Machine', 'calculator', '#3f7d3a', 'A running total with a paper tape.',
    'Add up a column of numbers like an old adding machine, with a tape you can check and edit.',
    'adding machine running total tape add up numbers calculator column sum',
    {
      css: '.tot{text-align:right;padding:18px;margin-top:14px;font:600 36px var(--serif)}.tape{margin-top:10px}.tape .item{font-variant-numeric:tabular-nums}',
      body: '<h1>Adding Machine</h1><div class="card tot" id="tot">0</div><form class="add" id="f"><input id="n" type="number" step="any" inputmode="decimal" placeholder="Number (minus to subtract)"><button class="primary">Add</button></form><div class="list tape" id="list"></div><button id="clr" style="width:100%;margin-top:10px">Clear tape</button>',
      js: `let s = load('addingmachine', []);
function render() { const t = s.reduce((a, x) => a + x, 0); $('tot').textContent = (Math.round(t * 1e6) / 1e6).toLocaleString(); $('list').innerHTML = s.map((x, i) => '<div class="card item"><div class="t"><b>' + (x < 0 ? '− ' : '+ ') + Math.abs(x).toLocaleString() + '</b></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>').reverse().join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const v = parseFloat($('n').value); if (isNaN(v)) return; s.push(v); $('n').value = ''; keep('addingmachine', s); render(); };
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x != null) { s.splice(+x, 1); keep('addingmachine', s); render(); } };
$('clr').onclick = () => { if (confirm('Clear the tape?')) { s = []; keep('addingmachine', s); render(); } }; render();`,
    });

  A('specialchars', 'Special Characters', 'hash', '#c2417a', '° © ½ — tap to grab.',
    'Symbols that are hard to type on a phone: degrees, fractions, arrows, accents. Tap to add them to the box, then copy.',
    'special characters symbols degree copyright fractions arrows accents copy paste',
    {
      css: '.g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px}.g button{min-height:48px;font-size:22px;padding:0}h2{font:600 17px var(--serif);margin:16px 0 0}#box{width:100%;margin-top:12px;font-size:20px}',
      body: '<h1>Special Characters</h1><input id="box" placeholder="Tap symbols, then copy"><button id="cp" style="width:100%;margin-top:8px">Copy</button><div id="g"></div>',
      js: `const S = [['Common', '° © ® ™ € £ ¥ ¢ § ¶ • …'], ['Maths', '± × ÷ ≈ ≠ ≤ ≥ √ ∞ π µ ‰'], ['Fractions', '½ ⅓ ⅔ ¼ ¾ ⅛ ⅜ ⅝ ⅞ ¹ ² ³'], ['Arrows', '← → ↑ ↓ ↔ ⇒ ↩ ↪'], ['Punctuation', '— – “ ” ‘ ’ « » ¿ ¡ ‹ ›'], ['Accents', 'é è ê ë á à â ä ñ ç ö ü']];
$('g').innerHTML = S.map(([n, c]) => '<h2>' + n + '</h2><div class="g">' + c.split(' ').map((x) => '<button data-c="' + x + '">' + x + '</button>').join('') + '</div>').join('');
$('g').onclick = (e) => { const c = e.target.dataset.c; if (c) $('box').value += c; };
$('cp').onclick = async () => { const b = $('box'); b.select(); try { await navigator.clipboard.writeText(b.value); $('cp').textContent = 'Copied'; } catch { try { document.execCommand('copy'); $('cp').textContent = 'Copied'; } catch { $('cp').textContent = 'Select and copy the box'; } } setTimeout(() => ($('cp').textContent = 'Copy'), 1500); };`,
    });

  A('energyconv', 'Calories and Kilojoules', 'flame', '#ea7a24', '250 Cal is 1,046 kJ.',
    'Convert food energy between calories (kcal) and kilojoules, for labels from other countries.',
    'calories kilojoules converter kcal kj food energy labels',
    calc('energyconv', 'Calories and Kilojoules', 'Food “Calories” are kilocalories.',
      f('x', 'Amount', 250) + f('u', 'Unit', '', o([['kcal', 'Calories (kcal)'], ['kj', 'Kilojoules']])),
      M('r', 'Converted'),
      `function go() { put('r', $('u').value === 'kcal' ? num(v('x') * 4.184, 0) + ' kJ' : num(v('x') / 4.184, 0) + ' Cal'); }`));

  A('meetingcost', 'Meeting Cost', 'users', '#d93f4c', 'This meeting costs $420.',
    'What a meeting costs in salaries, by people, average pay and length.',
    'meeting cost calculator salaries people time hourly expensive meetings',
    calc('meetingcost', 'Meeting Cost', '',
      f('n', 'People', 8) + f('s', 'Average salary ($/yr)', 90000) + f('m', 'Minutes', 60, undefined, true),
      R('w', 'Every week, for a year') + M('c', 'This meeting'),
      `function go() { const c = v('n') * (v('s') / 2080) * (v('m') / 60); put('c', $$(c)); put('w', $$(c * 50)); }`));

  A('tippool', 'Tip Pool Split', 'coins', '#3f7d3a', '$640 split by hours worked.',
    'Split pooled tips between staff by hours worked.',
    'tip pool split servers staff hours worked share tips restaurant',
    calc('tippool', 'Tip Pool Split', 'Enter up to five people’s hours.',
      f('t', 'Total tips ($)', 640, undefined, true) + f('a', 'Person 1 hours', 8) + f('b', 'Person 2 hours', 6) + f('c', 'Person 3 hours', 6) + f('d', 'Person 4 hours', 4) + f('e', 'Person 5 hours', ''),
      R('pa', 'Person 1') + R('pb', 'Person 2') + R('pc', 'Person 3') + R('pd', 'Person 4') + R('pe', 'Person 5') + M('ph', 'Per hour'),
      `function go() { const ks = ['a', 'b', 'c', 'd', 'e'], h = ks.reduce((t, k) => t + v(k), 0), r = h ? v('t') / h : 0; ks.forEach((k) => put('p' + k, v(k) ? $$(v(k) * r) : '–')); put('ph', $$(r)); }`));

  G('tzabbrev', 'Time Zone Abbreviations', 'clock', '#0e7490', 'PT is 3 hours behind ET.',
    'What time zone abbreviations mean, and how far apart they are.',
    'time zone abbreviations est pst cst gmt utc bst cet meaning',
    'Standard time · offset from UTC.', [
      ['North America', [['ET (EST / EDT)', 'Eastern · UTC−5 / −4'], ['CT (CST / CDT)', 'Central · UTC−6 / −5'], ['MT (MST / MDT)', 'Mountain · UTC−7 / −6'], ['PT (PST / PDT)', 'Pacific · UTC−8 / −7'], ['AKT', 'Alaska · UTC−9 / −8'], ['HST', 'Hawaii · UTC−10']]],
      ['Elsewhere', [['GMT / UTC', 'UTC+0'], ['BST', 'British Summer · UTC+1'], ['CET / CEST', 'Central Europe · UTC+1 / +2'], ['IST', 'India · UTC+5:30'], ['JST', 'Japan · UTC+9'], ['AEST', 'Sydney · UTC+10']]]],
    'Daylight saving dates differ by country.');

  return list;
}
