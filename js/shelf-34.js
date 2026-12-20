// Shelf, part thirty-four: around the house (cleaning, clothes, papers and emergencies).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf34(doc) {
  const { list, L, N, G, C } = kit(doc, 'home');

  C('bathroomclean', 'Bathroom Deep Clean', 'droplets', Z.te, '9 jobs, top to bottom.', 'Every job for a properly clean bathroom, in the right order.',
    'Work top to bottom, dry to wet.', [['First', ['Clear the counters', 'Spray the shower and tub, let it sit', 'Toilet cleaner in the bowl']], ['Clean', ['Mirror and fixtures', 'Counter and sink', 'Shower and tub', 'Toilet, outside then inside', 'Wipe the light switch and handles']], ['Finish', ['Empty the bin', 'Fresh towels', 'Sweep and mop the floor']]]);
  C('kitchenclean', 'Kitchen Deep Clean', 'utensils', Z.o, 'Fridge, oven, cupboards.', 'A deep clean of the kitchen, a little at a time or all at once.',
    'The jobs the daily wipe misses.', [['Appliances', ['Clean out the fridge', 'Oven and racks', 'Microwave (steam a bowl of water and lemon)', 'Dishwasher filter', 'Kettle descale']], ['Surfaces', ['Cupboard fronts and handles', 'Backsplash', 'Range hood filter', 'Top of the fridge and cupboards']], ['Finish', ['Sink and drain', 'Bin, inside and out', 'Floor, including under things']]]);
  C('springclean', 'Spring Cleaning', 'sun', Z.y, 'Windows, curtains, mattresses.', 'The once-a-year jobs, room by room.',
    'Once a year, all through the house.', [['Everywhere', ['Wash windows inside and out', 'Wash curtains or blinds', 'Dust ceiling fans and light fittings', 'Wipe skirting boards', 'Wash walls and doors where marked']], ['Bedrooms', ['Flip or rotate mattresses', 'Wash pillows and duvets', 'Clear out under the beds']], ['Living areas', ['Vacuum the sofa, under cushions', 'Move furniture and clean underneath', 'Shampoo rugs']], ['Outside', ['Sweep the porch', 'Clean outdoor furniture', 'Wash bins']]]);
  C('moveoutclean', 'Move-Out Cleaning', 'house', Z.b, 'Get the deposit back.', 'What landlords check when you move out.',
    'Take photos when you’re done.', [['Kitchen', ['Oven and stovetop', 'Inside the fridge and freezer', 'Inside all cupboards', 'Sink and taps']], ['Bathroom', ['Toilet, shower, tub', 'Grout and caulk', 'Mirror and cabinet']], ['Every room', ['Fill nail holes', 'Wipe walls, switches and doors', 'Inside closets', 'Windows and sills', 'Floors and carpets']], ['Last', ['Remove all rubbish', 'Return every key', 'Photos of each room', 'Note meter readings']]]);
  C('declutter30', '30-Day Declutter', 'package', Z.g, 'Day 12: the junk drawer.', 'One small decluttering job a day for a month.',
    'One a day. Fifteen minutes is enough.', [['Week 1', ['Junk drawer', 'Under the kitchen sink', 'Bathroom cabinet', 'Spice rack', 'Fridge door', 'Coat closet', 'Shoes']], ['Week 2', ['Sock drawer', 'T-shirts', 'Bedside table', 'Handbags and backpacks', 'Linen closet', 'Towels', 'Makeup and toiletries']], ['Week 3', ['Books', 'DVDs and games', 'Cables and chargers', 'Paperwork pile', 'Kids’ toys', 'Craft supplies', 'Mugs and water bottles']], ['Week 4', ['Food containers', 'Pantry', 'Car', 'Garage shelf', 'Phone photos', 'Email inbox', 'Drop off the donations']]]);
  C('digitalcleanup', 'Digital Clean-Up', 'image', Z.v, 'Back up photos, clear the inbox.', 'Tidy your phone, photos, email and accounts.',
    'A few hours, once or twice a year.', [['Phone', ['Delete apps you don’t use', 'Back up photos', 'Delete duplicate and blurry photos', 'Update the operating system']], ['Email', ['Unsubscribe from newsletters', 'Archive old mail', 'Set up filters']], ['Accounts', ['Close accounts you don’t use', 'Cancel unused subscriptions', 'Check who has access to shared files']], ['Computer', ['Empty downloads folder', 'Clear the desktop', 'Back up files']]]);
  C('passwordcheck', 'Password Check-Up', 'lock', Z.k, 'Turn on two-step sign-in.', 'Steps to make your accounts safer. Nothing here stores a password.',
    'Tick off each one. No passwords are saved here.', [['Most important accounts', ['Email: strong, unique password', 'Email: two-step sign-in on', 'Bank: two-step sign-in on', 'Phone carrier: account PIN set', 'Apple or Google account: recovery set up']], ['Everything else', ['Use a password manager', 'Change any reused passwords', 'Check for breaches (haveibeenpwned.com)', 'Remove old devices from accounts']]]);
  C('leavingtrip', 'Leaving the House for a Trip', 'plane', Z.b, 'Bins out, thermostat down.', 'What to do before you leave home for a few days or more.',
    'The night before and the morning you go.', [['Before', ['Pause mail and deliveries', 'Ask a neighbour to watch the house', 'Empty the fridge of things that spoil', 'Water the plants', 'Arrange pet care']], ['Leaving', ['Thermostat down (or up in summer)', 'Unplug small appliances', 'Take the bins out', 'Run the dishwasher, empty it', 'Lights on a timer', 'Lock windows and doors', 'Check the stove is off']]]);
  C('closeup', 'Closing Up for Winter', 'thermometer', Z.t, 'Drain the pipes at the cabin.', 'Closing a cabin, cottage or summer place for the cold months.',
    'Before the first hard freeze.', [['Water', ['Shut off the water main', 'Drain pipes and water heater', 'Antifreeze in drains and toilet', 'Disconnect outdoor hoses']], ['Inside', ['Empty the fridge, prop it open', 'Remove food that attracts pests', 'Strip beds, store bedding sealed', 'Set traps']], ['Outside', ['Store outdoor furniture', 'Clean gutters', 'Cover the grill', 'Lock the shed']]]);
  C('newhome', 'First Week in a New Home', 'key', Z.g, 'Change the locks first.', 'Jobs for your first week after moving in.',
    'Safety first, then comfort.', [['Safety', ['Change or rekey the locks', 'Test smoke and CO alarms', 'Find the water shut-off and breaker panel', 'Check the fire extinguisher']], ['Set up', ['Set up internet', 'Update your address everywhere', 'Register to vote at the new address', 'Find the nearest urgent care']], ['Settle in', ['Unpack the kitchen first', 'Meet the neighbours', 'Learn bin day', 'Deep clean before unpacking everything']]]);
  C('petproof', 'Pet-Proofing', 'paw-print', Z.am, 'Cords tucked, bins lidded.', 'Make the house safe before a new puppy or kitten comes home.',
    'Get down to their eye level and look around.', [['Dangers', ['Tuck away electrical cords', 'Lids on bins', 'Medicines up high', 'Cleaning products in a latched cupboard', 'Check houseplants are pet-safe', 'Chocolate, grapes, onions out of reach']], ['Set up', ['A safe space with a bed', 'Baby gates where needed', 'Toilet lid down', 'Small objects off the floor']]]);
  C('poweroutage', 'Power Outage', 'zap', Z.y, 'Keep the freezer shut.', 'What to do when the power goes out, and after it comes back.',
    'Stay calm and keep the fridge closed.', [['Right away', ['Check if neighbours are out too', 'Report it to the power company', 'Unplug computers and TVs', 'Leave one light switched on']], ['While it’s out', ['Keep fridge and freezer closed', 'Use flashlights, not candles', 'Never run a generator indoors', 'Check on older neighbours']], ['After', ['Throw out food above 40°F for 2+ hours', 'Reset clocks and alarms', 'Restock batteries']]]);
  C('waterleak', 'Water Leak', 'droplet', Z.b, 'Shut off the water first.', 'What to do when a pipe bursts or water comes through the ceiling.',
    'Act fast. Water spreads.', [['Now', ['Turn off the water main', 'Turn off power to wet areas', 'Move valuables out of the way', 'Put down towels and buckets']], ['Next', ['Take photos and video', 'Call a plumber', 'Call your insurer', 'Start drying: fans, dehumidifier, open windows']], ['Within 48 hours', ['Pull up wet rugs', 'Check for mould', 'Keep all receipts']]]);
  C('fallyard', 'Fall Yard Work', 'leaf', Z.am, 'Rake, aerate, clean gutters.', 'Getting the yard ready for winter.',
    'Before the first frost.', [['Lawn', ['Rake or mulch leaves', 'Aerate', 'Overseed bare spots', 'Last mow a bit short', 'Fall fertilizer']], ['Garden', ['Pull spent plants', 'Plant spring bulbs', 'Mulch beds', 'Bring in tender pots']], ['Tools and house', ['Drain and store hoses', 'Clean gutters', 'Empty mower fuel', 'Store patio furniture']]]);
  C('springyard', 'Spring Yard Work', 'sprout', Z.g, 'Prune, edge, first mow.', 'Waking the yard up in spring.',
    'Once the ground dries out.', [['Clean up', ['Rake up winter debris', 'Cut back dead perennials', 'Prune shrubs that bloom in summer']], ['Lawn', ['Sharpen mower blade', 'First mow, high', 'Fill bare patches', 'Weed early']], ['Beds', ['Edge the beds', 'Add compost', 'Fresh mulch', 'Plan what to plant']]]);

  G('cleananything', 'How to Clean Anything', 'sparkles', Z.te, 'Grout: baking soda paste and a brush.', 'Quick ways to clean the tricky things around the house.',
    'Test on a hidden spot first.', [['Kitchen', [['Oven', 'Baking soda paste overnight, wipe, spray vinegar'], ['Microwave', 'Heat a bowl of water and lemon 3 minutes, wipe'], ['Burnt pan', 'Boil water and baking soda, scrape'], ['Stainless steel', 'Wipe with the grain, a drop of oil to finish'], ['Cutting boards', 'Coarse salt and half a lemon']]],
      ['Bathroom', [['Grout', 'Baking soda paste and an old toothbrush'], ['Shower head', 'Bag of vinegar tied on overnight'], ['Glass shower door', 'Vinegar spray, then squeegee'], ['Toilet ring', 'Pumice stone, wet']]],
      ['Around the house', [['Blinds', 'Old sock on your hand, damp'], ['Mattress', 'Baking soda, sit an hour, vacuum'], ['Baseboards', 'Dryer sheet after wiping'], ['Windows', '1 part vinegar to 1 part water, newspaper or microfibre']]]],
    'Never mix bleach with vinegar or ammonia.');
  G('washtemps', 'Wash Temperatures', 'thermometer', Z.b, 'Towels and sheets: hot.', 'Which water temperature to wash what in.',
    'Check the care label first.', [['Hot (130°F / 55°C+)', [['Towels and sheets', 'Kills germs and dust mites'], ['Whites', 'Cotton only'], ['Sick-day laundry', 'Anything a sick person used']]],
      ['Warm (90°F / 32°C)', [['Everyday clothes', 'Cotton, polyester blends'], ['Jeans', 'Inside out'], ['Kids’ clothes', 'Most stains come out']]],
      ['Cold (80°F / 27°C or less)', [['Darks and brights', 'Stops fading'], ['Delicates', 'Wool, silk, lace (gentle cycle)'], ['Blood and protein stains', 'Hot water sets them'], ['Most loads', 'Saves energy; modern detergent works']]]]);
  G('ironing', 'Ironing Temperatures', 'shirt', Z.k, 'Linen: hottest setting, damp.', 'Iron settings by fabric.',
    'Iron the coolest fabrics first.', [['Iron settings', [['Linen', '•••, high, iron while damp'], ['Cotton', '•••, high, with steam'], ['Wool', '••, medium, with a cloth over it'], ['Silk', '•, low, inside out'], ['Polyester', '•, low'], ['Nylon', '•, low'], ['Rayon', '•, low, inside out']]],
      ['Tips', [['Shirts', 'Collar, cuffs, sleeves, back, front'], ['Shiny marks', 'Use a pressing cloth on dark fabric'], ['No iron?', 'Hang in a steamy bathroom']]]]);
  G('shoecare', 'Shoe Care', 'footprints', Z.br, 'Suede: brush, never water.', 'How to clean and look after different shoes.',
    'Shoes last longer with a little care.', [['By material', [['Leather', 'Wipe, condition, polish, use shoe trees'], ['Suede', 'Suede brush and eraser; protect spray'], ['Canvas', 'Brush, then soap and water; air dry'], ['Running shoes', 'Hand wash; never the dryer']]],
      ['Problems', [['Smelly shoes', 'Baking soda overnight'], ['Wet shoes', 'Stuff with newspaper, dry away from heat'], ['Salt stains', '1 part vinegar to 2 parts water']]]]);
  G('paperstokeep', 'Papers to Keep', 'file-text', Z.i, 'Tax returns: 7 years.', 'How long to keep bills, receipts and records, and what to shred.',
    'A rough guide for the US. Check with an accountant for your case.', [['Forever', [['Birth and marriage certificates', 'Safe place'], ['Social Security card', 'Safe place'], ['Wills', 'Safe place, tell someone where'], ['Property deeds', 'Safe place']]],
      ['7 years', [['Tax returns and records', 'Plus receipts that back them up'], ['Records of selling a home or shares', '7 years after selling']]],
      ['1 year', [['Pay stubs', 'Until you check your W-2'], ['Bank statements', 'Unless needed for taxes']]],
      ['Shred soon', [['Receipts', 'Once returns or warranties end'], ['Utility bills', 'After paying, unless for taxes'], ['Credit card offers', 'Right away']]]]);
  G('pruning', 'When to Prune', 'scissors', Z.g, 'Lilacs: right after they bloom.', 'When to cut back common shrubs and trees.',
    'Rule of thumb: spring bloomers after flowering, summer bloomers in late winter.', [['After flowering', [['Lilac', 'Right after blooms fade'], ['Forsythia', 'Right after blooms fade'], ['Azalea', 'Within 3 weeks of flowering'], ['Big-leaf hydrangea', 'Just after flowering, lightly']]],
      ['Late winter', [['Roses', 'When forsythia blooms'], ['Butterfly bush', 'Cut hard, to 12 inches'], ['Panicle hydrangea', 'Late winter'], ['Fruit trees', 'While dormant']]],
      ['Any time', [['Dead or broken branches', 'Cut them out as you see them']]]]);
  G('flowerbulbs', 'Flower Bulbs', 'sprout', Z.p, 'Tulips: plant in fall, 6 inches deep.', 'When and how deep to plant common bulbs.',
    'Plant pointy end up, about 3 times as deep as the bulb is tall.', [['Plant in fall', [['Tulips', '6 to 8 in deep, blooms in spring'], ['Daffodils', '6 in deep, deer leave them alone'], ['Crocus', '3 to 4 in deep'], ['Hyacinth', '6 in deep'], ['Alliums', '6 to 8 in deep']]],
      ['Plant in spring', [['Dahlias', 'After frost, 6 in deep'], ['Gladiolus', '4 to 6 in deep, every 2 weeks'], ['Lilies', '6 to 8 in deep']]]]);
  G('fertilizer', 'Fertilizer Guide', 'leaf', Z.am, '10-10-10: an all-round feed.', 'What the numbers on a fertilizer bag mean and what to use.',
    'N-P-K: nitrogen, phosphorus, potassium.', [['The numbers', [['N (first)', 'Leaves and green growth'], ['P (second)', 'Roots and flowers'], ['K (third)', 'Overall health']]],
      ['What to use', [['Lawn', 'High first number, e.g. 24-0-6'], ['Vegetables', 'Balanced, e.g. 10-10-10'], ['Flowers', 'Higher middle number, e.g. 5-10-5'], ['Houseplants', 'Liquid, half strength, spring and summer']]],
      ['Tips', [['Too much burns', 'Follow the bag; less is safer'], ['Water in', 'Water after granules'], ['Winter', 'Most plants don’t need feeding']]]]);
  G('watering', 'How Much to Water', 'droplets', Z.b, 'Lawns: 1 inch a week.', 'How often and how much to water lawns, gardens and pots.',
    'Water deeply and less often. Early morning is best.', [['Outside', [['Lawn', '1 inch a week, in 1 or 2 waterings'], ['Vegetables', '1 to 2 inches a week'], ['New plants', 'Every day or two for the first 2 weeks'], ['Trees, established', 'Deep soak every 2 weeks in dry spells'], ['Pots', 'Daily in hot weather']]],
      ['Check', [['Finger test', 'Water when the top inch is dry'], ['Tuna can', 'Put one out to measure an inch of sprinkler water']]]]);

  L('mysizes', 'My Sizes', 'shirt', Z.p, 'Jeans 32x30, shoes 10.', 'Your clothing and shoe sizes in different stores, for shopping online.',
    [['n', 'Item'], ['s', 'Size'], ['w', 'Store or brand']], { sort: { k: 'n' }, count: '# sizes', seed: [{ n: 'Jeans', s: '32 x 30', w: 'Levi’s' }, { n: 'Shoes', s: '10', w: 'Nike' }, { n: 'Shirt', s: 'M', w: 'Uniqlo' }] });
  L('jewelry', 'Jewelry Box', 'sparkles', Z.y, '18 pieces, 3 to repair.', 'Your jewelry, where it’s kept and what it’s worth, for insurance too.',
    [['n', 'Piece'], ['w', 'Where it’s kept'], ['a', 'Value', 'money']], { sort: { k: 'n' }, right: 'a', total: { k: 'a', label: '# pieces, $ in all' }, seed: [{ n: 'Grandma’s ring', w: 'Top drawer box', a: 1200 }] });
  L('manuals', 'Product Manuals', 'book-open', Z.t, 'Dishwasher manual saved.', 'Links to manuals for appliances and gadgets, so you can find them fast.',
    [['n', 'Item'], ['u', 'Link or where the paper copy is']], { sort: { k: 'n' }, count: '# manuals', seed: [{ n: 'Dishwasher', u: 'Kitchen drawer' }, { n: 'Furnace', u: 'Taped to the side' }] });
  L('shutoffs', 'Shut-Offs', 'wrench', Z.r, 'Water main: basement, left wall.', 'Where to turn off water, gas and power, written down before you need it.',
    [['n', 'What'], ['w', 'Where it is']], { count: '# shut-offs', seed: [{ n: 'Water main', w: 'Basement, front wall' }, { n: 'Gas', w: 'Outside by the meter' }, { n: 'Breaker panel', w: 'Garage' }] });
  L('breakers', 'Breaker Panel Map', 'zap', Z.y, '12: kitchen outlets.', 'Which breaker controls which room or appliance.',
    [['n', 'Breaker number', 'number'], ['w', 'What it controls']], { sort: { k: 'n' }, count: '# breakers', seed: [{ n: 1, w: 'Kitchen outlets' }, { n: 2, w: 'Fridge' }, { n: 5, w: 'Bedrooms lights' }] });
  L('decorideas', 'Decor Ideas', 'palette', Z.v, 'Sage green for the hallway.', 'Ideas for each room: colours, furniture and things to buy.',
    [['n', 'Idea'], ['r', 'Room'], ['a', 'Cost', 'money']], { group: 'r', right: 'a', toggle: { k: 'done', on: 'Done', note: 'Done' }, seed: [{ n: 'Sage green walls', r: 'Hallway', a: 80 }, { n: 'Floating shelves', r: 'Living room', a: 60 }] });
  L('plantcuttings', 'Plant Cuttings', 'sprout', Z.g, 'Pothos rooting in water.', 'Cuttings and propagations, when you started them and how they’re doing.',
    [['n', 'Plant'], ['d', 'Started', 'date'], ['s', 'Stage, e.g. Roots showing']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Potted', note: 'Potted' }, seed: [{ n: 'Pothos', d: D(-14), s: 'Roots 1 inch' }] });
  L('firewood', 'Firewood', 'flame', Z.am, '1 cord stacked, seasoning.', 'Firewood bought or cut, when, and when it’s dry enough to burn.',
    [['n', 'Batch'], ['d', 'Got it', 'date'], ['a', 'Cost', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# loads, $ spent' }, seed: [{ n: 'Half cord, oak', d: D(-60), a: 180 }] });

  N('humidity', 'Indoor Humidity', 'droplets', Z.t, '42% in the bedroom.', 'Humidity readings at home. Aim for 30 to 50%.',
    { placeholder: 'Humidity %', unit: '%', goal: 45, note: 'Which room', latest: 'Latest reading' });

  return list;
}
