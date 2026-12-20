// Shelf, part thirty-five: around the house (storms, DIY guides, yard, hosting).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M } from './kit.js';

export function shelf35(doc) {
  const { list, L, N, G, C, P, K } = kit(doc, 'home');

  C('earthquake', 'Earthquake Prep', 'house', Z.br, 'Strap the bookcase to the wall.', 'Get your home and family ready for an earthquake.',
    'Drop, cover and hold on.', [['Home', ['Strap tall furniture to walls', 'Secure the water heater', 'Heavy things on low shelves', 'Know how to shut off gas']], ['Supplies', ['Water, 1 gallon per person per day, 3 days', 'Food for 3 days', 'Flashlight and batteries', 'First aid kit', 'Shoes by the bed']], ['Plan', ['Pick a meeting place', 'Out-of-area contact person', 'Practise drop, cover, hold on']]]);
  C('wildfire', 'Wildfire Prep', 'flame', Z.r, 'Clear 5 feet around the house.', 'Protect your home and be ready to leave quickly in fire season.',
    'Leave early if told to.', [['Around the house', ['Clear dead leaves from gutters and roof', 'Nothing that burns within 5 feet of the house', 'Move firewood away from the house', 'Trim branches near the roof']], ['Go bag', ['Masks (N95)', 'Medicines', 'Documents and chargers', 'Water and snacks', 'Pet supplies']], ['Plan', ['Know two ways out', 'Sign up for local alerts', 'Keep the car fuelled']]]);
  C('floodprep', 'Flood Prep', 'waves', Z.b, 'Valuables off the floor.', 'Get ready for heavy rain and flooding.',
    'Never walk or drive through flood water.', [['Before', ['Clear gutters and drains', 'Move valuables upstairs', 'Check the sump pump', 'Photos of belongings for insurance', 'Check if you have flood insurance']], ['When it’s coming', ['Charge phones', 'Fill the car', 'Turn off power if water is rising', 'Move to higher ground if told']], ['After', ['Photos of damage', 'Throw out food that touched flood water', 'Call your insurer']]]);
  C('tornado', 'Tornado Safety', 'cloud-sun', Z.k, 'Basement or an inside room.', 'Know where to go and what to have ready for a tornado.',
    'Lowest floor, inside room, away from windows.', [['Plan', ['Pick your safe room', 'Sign up for weather alerts', 'Know the difference: watch vs warning', 'Practise with the family']], ['Safe room', ['Helmets or pillows', 'Flashlight', 'Weather radio', 'Shoes', 'Water']], ['After', ['Watch for downed lines', 'Check on neighbours', 'Photos of damage']]]);
  C('heatwave', 'Heat Wave Prep', 'sun', Z.o, 'Check on older neighbours.', 'Keep cool and safe when it gets very hot.',
    'Drink water before you’re thirsty.', [['Home', ['Test the air conditioning', 'Close blinds in the day', 'Fans by open windows at night', 'Know a cooling centre nearby']], ['People', ['Check on older relatives and neighbours', 'Never leave kids or pets in a car', 'Plan outdoor work for early morning']], ['Pets', ['Extra water bowls', 'Walk early or late', 'Check pavement with your hand']]]);
  C('mowertune', 'Mower Tune-Up', 'wrench', Z.g, 'New blade, new plug.', 'Spring service for a petrol lawn mower.',
    'Disconnect the spark plug first.', [['Service', ['Change the oil', 'Replace or clean the air filter', 'New spark plug', 'Sharpen or replace the blade', 'Clean under the deck', 'Fresh fuel']], ['Check', ['Tyre pressure or wheels', 'Pull cord', 'Grass bag for holes']]]);
  C('snowblower', 'Snow Blower Prep', 'thermometer', Z.t, 'Fresh fuel and shear pins.', 'Get the snow blower ready before the first storm.',
    'Do it before you need it.', [['Service', ['Fresh fuel with stabilizer', 'Change the oil', 'New spark plug', 'Check belts', 'Spare shear pins on hand']], ['Before snow', ['Start it once', 'Mark the edges of the drive', 'Clear the path of hoses and toys']]]);
  C('poolopen', 'Opening the Pool', 'waves', Z.b, 'Cover off, pump on, shock.', 'Steps to open a pool for summer.',
    'Takes a weekend; swim in a few days.', [['Cover', ['Pump water off the cover', 'Remove, clean and dry the cover']], ['Equipment', ['Reconnect pump and filter', 'Remove winter plugs', 'Top up the water', 'Run the pump']], ['Water', ['Test the water', 'Balance alkalinity and pH', 'Shock it', 'Brush and vacuum', 'Test again before swimming']]]);
  C('poolclose', 'Closing the Pool', 'waves', Z.t, 'Lower the water, blow the lines.', 'Steps to close a pool for winter.',
    'When water stays under 65°F.', [['Water', ['Balance the water', 'Shock it', 'Add winter chemicals', 'Lower the water level']], ['Equipment', ['Blow out the lines', 'Drain pump and filter', 'Winter plugs in', 'Store ladders and toys']], ['Cover', ['Clean the pool', 'Put on the cover', 'Water bags or straps']]]);
  C('afterparty', 'After-Party Clean-Up', 'party-popper', Z.p, 'Bins out, fridge first.', 'Clean up after people come over, in the fastest order.',
    'Fast order, so it’s done in under an hour.', [['First', ['Put food away', 'Collect cups and plates from every room', 'Bag the rubbish and recycling']], ['Then', ['Load the dishwasher', 'Soak pans', 'Wipe tables and counters', 'Spot-clean spills']], ['Last', ['Bins out', 'Quick vacuum', 'Return borrowed dishes']]]);
  C('officesupplies', 'Home Office Supplies', 'briefcase', Z.i, 'Printer ink, sticky notes.', 'Supplies for a home office, ticked off as you stock up.',
    'Restock when you run low.', [['Desk', ['Pens', 'Sticky notes', 'Notebook', 'Stapler and staples', 'Paper clips', 'Scissors', 'Tape']], ['Tech', ['Printer paper', 'Ink or toner', 'Spare charger', 'Batteries', 'USB stick']], ['Comfort', ['Desk lamp', 'Water bottle', 'Headphones']]]);
  C('nursery', 'Nursery Setup', 'baby', Z.p, 'Crib built, monitor on.', 'Getting a baby’s room ready.',
    'Have it done a month before the due date.', [['Furniture', ['Crib with a firm mattress', 'Fitted sheets (3)', 'Changing table or pad', 'Chair for feeding', 'Dresser']], ['Safety', ['Anchor furniture to walls', 'Cords out of reach', 'Nothing soft in the crib', 'Baby monitor', 'Night light']], ['Stock', ['Diapers and wipes', 'Diaper bin', 'Swaddles or sleep sacks', 'Laundry basket']]]);

  G('bulbbrightness', 'Bulb Brightness', 'lightbulb', Z.y, '60 W old bulb = 800 lumens LED.', 'Match old bulb watts to LED lumens, and pick the right colour.',
    'Buy by lumens, not watts.', [['Old bulb → LED', [['40 W', '450 lumens, about 6 W LED'], ['60 W', '800 lumens, about 9 W LED'], ['75 W', '1,100 lumens, about 12 W LED'], ['100 W', '1,600 lumens, about 15 W LED']]],
      ['Colour (Kelvin)', [['2700K', 'Warm white: bedrooms, living rooms'], ['3000K', 'Soft white: kitchens, bathrooms'], ['4000K', 'Cool white: garage, office'], ['5000K+', 'Daylight: workshops, reading']]]]);
  G('extensioncords', 'Extension Cord Guide', 'zap', Z.k, 'Space heater? No cord.', 'Which extension cord to use, and what never to plug into one.',
    'Lower gauge number = thicker cord.', [['Gauge', [['16 gauge', 'Lamps, phone chargers, up to 13 A'], ['14 gauge', 'Power tools, up to 15 A'], ['12 gauge', 'Heavy tools, long runs, up to 20 A']]],
      ['Never plug in', [['Space heaters', 'Wall outlet only'], ['Fridges and freezers', 'Wall outlet only'], ['Microwaves', 'Wall outlet only'], ['Another cord', 'Don’t chain cords']]],
      ['Safety', [['Warm cord', 'Unplug: it’s overloaded'], ['Under rugs', 'Never run cords under rugs'], ['Outside', 'Use cords marked W for outdoor use']]]]);
  G('woodtypes', 'Wood Types', 'hammer', Z.br, 'Pine: cheap, soft, easy to cut.', 'Common woods for projects and what they’re good for.',
    'From the hardware store.', [['Softwoods', [['Pine', 'Cheap, easy to work, dents easily'], ['Cedar', 'Outdoors, resists rot and bugs'], ['Douglas fir', 'Strong, for framing'], ['Pressure-treated', 'Decks and ground contact']]],
      ['Hardwoods', [['Oak', 'Strong, bold grain, furniture and floors'], ['Maple', 'Hard, smooth, cutting boards'], ['Walnut', 'Dark, pricey, fine furniture'], ['Poplar', 'Cheap hardwood, good for painting']]],
      ['Sheet goods', [['Plywood', 'Strong, flat, shelves and cabinets'], ['MDF', 'Smooth, paints well, hates water']]]]);
  G('whichglue', 'Which Glue?', 'droplet', Z.y, 'Wood to wood: wood glue.', 'The right glue for what you’re fixing.',
    'Clean, dry surfaces hold best.', [['By material', [['Wood', 'Wood glue (PVA); clamp 30 min'], ['Ceramic and china', 'Two-part epoxy'], ['Metal', 'Epoxy'], ['Plastic', 'Plastic cement or super glue'], ['Glass', 'UV glue or clear epoxy'], ['Fabric', 'Fabric glue'], ['Paper and card', 'Glue stick or white glue'], ['Shoes and rubber', 'Shoe goo or contact cement']]],
      ['Fast fixes', [['Super glue', 'Small hard things, seconds to set'], ['Hot glue', 'Crafts; weak in heat'], ['Construction adhesive', 'Heavy things, wood to wall']]]]);
  G('whichtape', 'Which Tape?', 'package', Z.o, 'Painting edges: painter’s tape.', 'Duct, painter’s, electrical and more, and when to use each.',
    'Tape for every job.', [['Tapes', [['Painter’s tape', 'Clean edges, peels off walls'], ['Duct tape', 'Strong, temporary fixes, not for ducts'], ['Electrical tape', 'Wrapping wires, stretches'], ['Packing tape', 'Sealing boxes'], ['Masking tape', 'Labels, light holding'], ['Double-sided tape', 'Rugs, light pictures'], ['Foil tape', 'Sealing ducts and vents'], ['Gaffer tape', 'Cords on floors, no sticky mess']]]]);
  G('caulk', 'Caulk and Sealant', 'droplets', Z.te, 'Bathtub: 100% silicone.', 'Which caulk or sealant to use where.',
    'Remove old caulk first. Tape both sides for a neat line.', [['Where', [['Tub and shower', '100% silicone, mould-resistant'], ['Kitchen sink', 'Silicone'], ['Trim and baseboards', 'Paintable acrylic latex'], ['Windows outside', 'Polyurethane or exterior silicone'], ['Concrete cracks', 'Concrete caulk'], ['Gaps around pipes', 'Expanding foam']]]]);
  G('handsewing', 'Hand Sewing Stitches', 'scissors', Z.p, 'Sew on a button in 5 minutes.', 'Basic stitches for buttons, hems and small tears.',
    'A needle, thread and 10 minutes.', [['Stitches', [['Running stitch', 'In and out in a line. Quick seams.'], ['Backstitch', 'Strong seam: each stitch starts behind the last'], ['Slip stitch', 'Invisible hems and closing gaps'], ['Whipstitch', 'Over the edge, for felt and edges']]],
      ['Button', [['1', 'Double the thread, knot the end'], ['2', 'Sew through the holes 6 times, over a pin for slack'], ['3', 'Wind thread around the stitches under the button'], ['4', 'Knot on the back']]]]);
  G('lowlight', 'Low-Light Plants', 'leaf', Z.g, 'Snake plant: thrives on neglect.', 'Houseplants that cope with dim rooms.',
    'For rooms with no direct sun.', [['Easy', [['Snake plant', 'Water every 2 to 3 weeks'], ['ZZ plant', 'Water monthly'], ['Pothos', 'Trails nicely, droops when thirsty'], ['Cast iron plant', 'Almost unkillable'], ['Peace lily', 'Flowers in low light, droops when dry']]],
      ['Pet-safe', [['Parlour palm', 'Slow growing'], ['Spider plant', 'Easy, makes babies'], ['Boston fern', 'Likes humidity']]]]);
  G('deerresistant', 'Deer-Resistant Plants', 'leaf', Z.br, 'Daffodils: deer leave them.', 'Plants deer usually leave alone. No plant is fully deer-proof.',
    'Deer will eat almost anything when hungry.', [['Flowers', [['Daffodils', 'Spring bulbs'], ['Lavender', 'Sun, dry soil'], ['Salvia', 'Long blooming'], ['Peonies', 'Big spring flowers'], ['Catmint', 'Tough, blue flowers']]],
      ['Shrubs', [['Boxwood', 'Evergreen'], ['Barberry', 'Prickly'], ['Spirea', 'Easy flowering shrub']]], ['Herbs', [['Rosemary', 'Strong scent'], ['Sage', 'Strong scent'], ['Mint', 'Spreads fast']]]]);
  G('shadeplants', 'Shade Plants', 'sprout', Z.te, 'Hostas for the north side.', 'Plants for shady yards and beds.',
    'Under trees or on the north side.', [['Perennials', [['Hosta', 'Big leaves, many colours'], ['Astilbe', 'Feathery flowers, moist soil'], ['Coral bells', 'Colourful leaves'], ['Ferns', 'Easy, spreads'], ['Bleeding heart', 'Spring flowers']]],
      ['Annuals', [['Impatiens', 'Bright colour all summer'], ['Begonias', 'Pots and borders'], ['Coleus', 'Grown for leaves']]]]);
  G('pollinators', 'Pollinator Plants', 'sun', Z.y, 'Coneflowers feed bees all summer.', 'Flowers that feed bees, butterflies and hummingbirds.',
    'Plant in groups and skip pesticides.', [['Bees', [['Lavender', 'Summer'], ['Coneflower', 'Summer to fall'], ['Sunflowers', 'Late summer'], ['Bee balm', 'Summer']]],
      ['Butterflies', [['Milkweed', 'Monarch caterpillars need it'], ['Zinnias', 'Easy from seed'], ['Black-eyed Susan', 'Summer to fall'], ['Aster', 'Fall food']]],
      ['Hummingbirds', [['Salvia', 'Red and purple'], ['Honeysuckle (native)', 'Climbing vine'], ['Cardinal flower', 'Bright red']]]]);

  L('furnituresizes', 'Furniture Sizes', 'ruler', Z.br, 'Sofa: 84 x 36 x 32 in.', 'Measurements of your furniture, for moving and new rooms.',
    [['n', 'Piece'], ['w', 'Width', 'number', ' in'], ['d', 'Depth', 'number', ' in'], ['h', 'Height', 'number', ' in']], { sort: { k: 'n' }, count: '# pieces', seed: [{ n: 'Sofa', w: 84, d: 36, h: 32 }, { n: 'Bed (queen frame)', w: 64, d: 86, h: 40 }] });
  L('windowsizes', 'Window Measurements', 'layout-grid', Z.t, 'Bedroom: 35 x 60 in.', 'Window sizes for each room, for blinds and curtains.',
    [['n', 'Window'], ['w', 'Width', 'number', ' in'], ['h', 'Height', 'number', ' in'], ['m', 'Inside or outside mount']], { sort: { k: 'n' }, count: '# windows', seed: [{ n: 'Bedroom', w: 35, h: 60, m: 'Inside' }] });
  L('hottub', 'Hot Tub Log', 'thermometer', Z.b, 'pH 7.4, chlorine 3.', 'Water tests, chemicals added and filter cleans.',
    [['d', 'Date', 'date'], ['p', 'pH', 'number'], ['c', 'Chlorine or bromine', 'number'], ['n', 'Added or done']], { sort: { k: 'd', desc: true }, count: '# tests', seed: [{ d: D(-2), p: 7.4, c: 3, n: 'Cleaned filter' }] });
  L('seedpackets', 'Seed Packets', 'sprout', Z.g, '24 packets, 6 to sow in March.', 'Seeds you have, how old they are and when to sow.',
    [['n', 'Seed'], ['y', 'Packed for year', 'number'], ['s', 'Sow when']], { sort: { k: 'n' }, count: '# packets', toggle: { k: 'done', on: 'Sown', note: 'Sown' }, seed: [{ n: 'Tomato, Cherry', y: 2026, s: 'Indoors, March' }, { n: 'Basil', y: 2025, s: 'After frost' }] });
  L('seating', 'Seating Chart', 'users', Z.p, 'Table 2: the cousins.', 'Who sits where at a dinner, party or wedding.',
    [['n', 'Guest'], ['t', 'Table']], { group: 't', sort: { k: 't' }, count: '# guests seated', seed: [{ n: 'Grandma', t: 'Table 1' }, { n: 'Uncle Joe', t: 'Table 1' }, { n: 'Mia', t: 'Kids’ table' }] });

  N('homevalue', 'Home Value', 'house', Z.g, 'Estimate $412,000.', 'Track estimates of what your home is worth over time.',
    { placeholder: 'Estimate ($)', unit: '', note: 'Source', latest: 'Latest estimate', days: 365 });

  P('chorepicker', 'Chore Picker', 'list-checks', Z.te, 'Today: wipe the fridge.', 'Can’t decide which chore to do? Let it pick a 15-minute one.',
    'One small job, right now.', 'Pick a chore', ['Wipe the fridge shelves', 'Clean the microwave', 'Dust the living room', 'Wash the bathroom mirror', 'Sort the mail pile', 'Vacuum the stairs', 'Wipe light switches', 'Empty the car of rubbish', 'Clean the shower head', 'Fold one load of laundry'], 'Add a chore');

  K('movingtruck', 'Moving Truck Size', 'package', Z.o, '2 bedrooms: a 15 to 16 ft truck.', 'What size moving truck to rent for your home.',
    'A rough guide. Size up if in doubt.', f('r', 'Bedrooms', '2', o([['0', 'Studio'], ['1', '1 bedroom'], ['2', '2 bedrooms'], ['3', '3 bedrooms'], ['4', '4 or more']]), true),
    R('b', 'Boxes, roughly') + M('t', 'Truck size'), `function go() { const r = +$('r').value; put('t', ['10 to 12 ft', '12 to 15 ft', '15 to 17 ft', '20 to 22 ft', '26 ft'][r]); put('b', [15, 30, 50, 70, 100][r] + ' boxes'); }`);
  K('movingboxes', 'Moving Boxes', 'package', Z.br, '18 small, 15 medium, 9 large.', 'How many boxes to get, by number of rooms.',
    'Count bedrooms, living rooms, kitchen and office.', f('r', 'Rooms', 5) + f('l', 'Stuff', '1', o([['0.7', 'Light'], ['1', 'Average'], ['1.4', 'Lots']])),
    R('s', 'Small (books, kitchen)') + R('m', 'Medium (clothes, toys)') + R('lg', 'Large (bedding, lampshades)') + M('t', 'Boxes in all'),
    `function go() { const t = Math.ceil(v('r') * 9 * +$('l').value); put('s', Math.round(t * 0.4)); put('m', Math.round(t * 0.35)); put('lg', Math.round(t * 0.25)); put('t', t); }`);
  K('pavers', 'Patio Pavers', 'layout-grid', Z.k, '144 sq ft: 166 pavers.', 'How many pavers for a patio or path, with 10% extra.',
    '', f('a', 'Patio length (ft)', 12) + f('b', 'Patio width (ft)', 12) + f('c', 'Paver length (in)', 12) + f('d', 'Paver width (in)', 12),
    R('ar', 'Area') + R('sand', 'Base sand, 1 in deep') + M('n', 'Pavers (+10%)'),
    `function go() { const ar = v('a') * v('b'), p = v('c') * v('d') / 144; put('ar', num(ar) + ' sq ft'); put('n', p ? Math.ceil(ar / p * 1.1) : '–'); put('sand', num(ar / 12 / 27, 2) + ' cu yd'); }`);
  K('gardensoil', 'Garden Soil', 'sprout', Z.am, '4 x 8 bed: 32 bags.', 'How much soil to fill a raised bed or garden area.',
    '', f('l', 'Length (ft)', 8) + f('w', 'Width (ft)', 4) + f('d', 'Depth (in)', 12) + f('b', 'Bag size (cu ft)', 1.5),
    R('cf', 'Cubic feet') + R('cy', 'Cubic yards (bulk)') + M('n', 'Bags'),
    `function go() { const cf = v('l') * v('w') * v('d') / 12; put('cf', num(cf)); put('cy', num(cf / 27, 2)); put('n', v('b') ? Math.ceil(cf / v('b')) : '–'); }`);
  K('heatersize', 'Heater Size', 'thermometer', Z.r, '150 sq ft: a 1,500 W heater.', 'What size space heater a room needs.',
    'About 10 watts per square foot with 8 ft ceilings.', f('a', 'Room length (ft)', 12) + f('b', 'Room width (ft)', 12) + f('i', 'Insulation', '10', o([['8', 'Good'], ['10', 'Average'], ['12', 'Poor or drafty']]), true),
    R('ar', 'Area') + R('btu', 'BTU') + M('w', 'Heater watts'), `function go() { const ar = v('a') * v('b'), w = ar * +$('i').value; put('ar', num(ar) + ' sq ft'); put('w', num(w, 0) + ' W'); put('btu', num(w * 3.412, 0)); }`);

  return list;
}
