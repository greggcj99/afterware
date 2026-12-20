// Shelf, part forty-eight: family and friends (babies, growing up, older parents, pets, friendship).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf48(doc) {
  const { list, L, N, G, C, P } = kit(doc, 'people');

  L('babygifts', 'Baby Gifts', 'gift', Z.p, '22 gifts, 15 thank-yous sent.', 'Gifts for a new baby: who sent what, and thank-you notes.',
    [['n', 'From'], ['g', 'Gift']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', seed: [{ n: 'Aunt Rosa', g: 'Knitted blanket' }] });
  L('milkstash', 'Milk Stash', 'droplet', Z.b, '42 oz in the freezer.', 'Frozen breast milk bags, oldest first, so nothing goes to waste.',
    [['d', 'Pumped', 'date'], ['oz', 'Ounces', 'number', ' oz']], { sort: { k: 'd' }, right: 'oz', toggle: { k: 'used', on: 'Used', note: 'Used' }, count: '# bags', seed: [{ d: D(-20), oz: 4 }, { d: D(-12), oz: 5 }] });
  L('whoswhere', 'Who’s Where This Week', 'calendar', Z.o, 'Tue: Leo swim 5 pm, Dad picks up.', 'Everyone’s activities this week and who’s driving.',
    [['w', 'What'], ['d', 'Day', 'date'], ['t', 'Time', 'time'], ['p', 'Who takes them']], { group: 'd', sort: { k: 't' }, pastFade: 'd', seed: [{ w: 'Leo swim', d: D(1), t: '17:00', p: 'Dad' }, { w: 'Maya piano', d: D(2), t: '16:30', p: 'Mum' }] });
  L('weddinggifts', 'Wedding Gifts', 'gift', Z.y, '64 gifts, 40 notes written.', 'Wedding gifts received and thank-you notes sent.',
    [['n', 'From'], ['g', 'Gift']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', seed: [] });
  L('condolences', 'Condolences Received', 'heart', Z.k, 'Flowers from the Parks.', 'Cards, flowers and meals people sent, so you can thank them when you’re ready.',
    [['n', 'From'], ['w', 'What they sent']], { toggle: { k: 'thanked', on: 'Thanked', note: 'Thanked' }, count: '# kindnesses', seed: [] });
  L('teachers', 'Teachers and Coaches', 'graduation-cap', Z.i, 'Ms Patel, Year 3.', 'Your kids’ teachers, coaches and tutors, with how to reach them.',
    [['n', 'Name'], ['r', 'Role, e.g. Maya’s teacher'], ['c', 'Phone or email']], { sort: { k: 'n' }, count: '# people', seed: [{ n: 'Ms Patel', r: 'Maya’s teacher', c: '' }, { n: 'Coach Dan', r: 'Leo’s soccer', c: '' }] });
  L('kidsfriends', 'Kids’ Friends', 'users', Z.g, 'Ava’s mum: Jen, 555-0102.', 'Your kids’ friends and their parents’ details, for playdates and pick-ups.',
    [['n', 'Friend'], ['p', 'Parent'], ['c', 'Phone', 'tel'], ['note', 'Allergies, address']], { sort: { k: 'n' }, count: '# friends', seed: [{ n: 'Ava', p: 'Jen', c: '', note: '' }] });
  L('familyallergies', 'Family Allergies', 'heart-pulse', Z.r, 'Leo: peanuts (EpiPen).', 'Everyone’s allergies and reactions, to share with sitters, schools and hosts.',
    [['n', 'Who'], ['a', 'Allergy'], ['r', 'Reaction and what to do']], { group: 'n', count: '# allergies', seed: [{ n: 'Leo', a: 'Peanuts', r: 'EpiPen in bag, call 911' }] });
  L('thingstotell', 'Things to Tell', 'message-circle', Z.te, 'Tell Mum about the new job.', 'News and stories you want to remember to share with someone next time you talk.',
    [['n', 'What'], ['w', 'Tell who']], { group: 'w', toggle: { k: 'done', on: 'Told', note: 'Told' }, seed: [{ n: 'The new job', w: 'Mum' }, { n: 'That podcast', w: 'Sam' }] });
  L('familygoals', 'Family Goals', 'target', Z.v, 'Camp in 3 national parks.', 'Goals you’re working on together as a family this year.',
    [['n', 'Goal'], ['w', 'By when']], { toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# goals, % done', seed: [{ n: 'Camp in 3 national parks', w: 'August' }, { n: 'Dinner together 5 nights a week', w: 'Ongoing' }] });

  N('babyweight', 'Baby Weight', 'baby', Z.p, '14 lb 2 oz at 3 months.', 'Log your baby’s weight at home or at check-ups.',
    { placeholder: 'Pounds, e.g. 14.1', unit: 'lb', latest: 'Latest weight', note: 'Where weighed', days: 30 });

  G('bathnewborn', 'Bathing a Newborn', 'droplets', Z.b, 'Sponge baths until the cord falls off.', 'How to bath a newborn safely.',
    '2 or 3 baths a week is plenty.', [['Before', [['Room', 'Warm, no drafts'], ['Water', 'About 100°F (38°C); test with your elbow'], ['Ready', 'Towel, clean nappy and clothes within reach']]],
      ['Bath', [['Sponge baths', 'Until the cord stump falls off'], ['Hold', 'Support head and neck the whole time'], ['Wash', 'Face first with plain water, then body'], ['Never', 'Leave baby alone, even for a second']]]]);
  G('swaddle', 'How to Swaddle', 'baby', Z.te, 'Snug at the chest, loose at the hips.', 'Steps to swaddle a newborn, and when to stop.',
    'Stop once baby starts trying to roll.', [['Steps', [['1', 'Blanket in a diamond, fold top corner down'], ['2', 'Baby on back, shoulders at the fold'], ['3', 'Right arm down, wrap left side across, tuck'], ['4', 'Bring bottom up loosely over feet'], ['5', 'Left arm down, wrap right side across, tuck']]],
      ['Safety', [['Hips', 'Room for legs to bend'], ['Chest', 'Two fingers fit between blanket and chest'], ['Sleep', 'Always on their back']]]]);
  G('safesleep', 'Safe Sleep for Babies', 'moon', Z.v, 'Back to sleep, bare crib.', 'Safe sleep guidance to lower the risk of SIDS.',
    'ABC: Alone, on their Back, in a Crib.', [['Do', [['Back', 'Every sleep, naps too'], ['Firm, flat mattress', 'Fitted sheet only'], ['Room-share', 'Same room, own bed, first 6 months'], ['Sleep sack', 'Instead of loose blankets'], ['Smoke-free', 'Home and car']]],
      ['Don’t', [['Pillows, bumpers, toys', 'Nothing in the crib'], ['Sofa or armchair sleep', 'Very dangerous'], ['Overheating', 'Dress in one more layer than you'], ['Inclined sleepers', 'Not safe for sleep']]]]);
  G('teething', 'Teething Relief', 'smile', Z.y, 'Cold teething ring.', 'Ways to soothe a teething baby.',
    'Teeth often start around 6 months.', [['Try', [['Cold teething ring', 'From the fridge, not the freezer'], ['Clean finger', 'Rub the gums'], ['Cold washcloth', 'To chew on'], ['Cuddles', 'Extra comfort']]],
      ['Avoid', [['Teething gels with benzocaine', 'Not for babies'], ['Amber necklaces', 'Choking risk'], ['Frozen hard things', 'Can hurt gums']]], ['Call the doctor', [['High fever', 'Teething doesn’t cause high fevers']]]]);
  G('kitchenjobs', 'Kitchen Jobs by Age', 'utensils', Z.o, 'Age 5: crack eggs.', 'What kids can help with in the kitchen at each age.',
    'Always with a grown-up nearby.', [['By age', [['2 to 3', 'Wash veg, tear lettuce, stir cold things'], ['4 to 5', 'Crack eggs, measure, spread butter, cut soft food with a butter knife'], ['6 to 7', 'Peel, grate cheese, simple recipes'], ['8 to 9', 'Use a small knife with care, open cans, oven with help'], ['10 to 12', 'Follow recipes, use the stove with supervision'], ['13+', 'Cook simple meals alone']]]]);
  G('lifeskills', 'Life Skills by Age', 'list-checks', Z.g, 'Age 8: make their own lunch.', 'Everyday skills kids can learn as they grow.',
    'A rough guide; kids differ.', [['By age', [['3 to 5', 'Dress themselves, tidy toys, set the table'], ['6 to 8', 'Make bed, pack school bag, simple snacks'], ['9 to 11', 'Make lunch, do laundry with help, manage pocket money'], ['12 to 14', 'Cook a simple meal, use public transport, babysit siblings'], ['15 to 18', 'Budget, job, book appointments, fix small things, drive']]]]);
  G('parentneedshelp', 'Signs a Parent Needs Help', 'heart', Z.k, 'Unopened mail piling up.', 'Signs an older parent may need more support at home.',
    'Talk gently, and involve them in decisions.', [['Signs', [['House', 'Clutter, spoiled food, unpaid bills'], ['Body', 'Weight loss, bruises, trouble walking'], ['Memory', 'Missed appointments, repeating questions'], ['Medicines', 'Missed or doubled doses'], ['Driving', 'New dents, getting lost'], ['Mood', 'Withdrawn, stopped hobbies']]],
      ['Next steps', [['Talk', 'With them, then with siblings'], ['Doctor', 'Go to a visit together'], ['Help', 'Meals, cleaning, medical alert device']]]]);
  G('endoflife', 'Talking About End-of-Life Wishes', 'message-circle', Z.k, 'Start with “Have you thought about…?”', 'How to start a conversation about end-of-life wishes with someone you love.',
    'It’s a gift to the people you love.', [['Start', [['Pick a calm time', 'Not during a crisis'], ['Open gently', '“I’ve been thinking about the future…”'], ['Share your own', 'It makes it easier for them']]],
      ['Cover', [['Medical care', 'What matters most to them'], ['Who decides', 'Healthcare proxy'], ['Where', 'Home, hospital, hospice'], ['After', 'Funeral wishes, documents']]]]);
  G('makingfriends', 'Making Friends as an Adult', 'users', Z.te, 'Join something that meets weekly.', 'Ideas for making new friends after school and university.',
    'Friendship takes time; keep showing up.', [['Where', [['Weekly groups', 'Clubs, classes, teams, choirs'], ['Volunteering', 'Same people, shared purpose'], ['Work', 'Lunch with a colleague'], ['Neighbours', 'Say yes to block parties'], ['Apps', 'Friend-finding apps exist too']]],
      ['How', [['Repeat contact', 'Seeing people often matters most'], ['Make the invite', 'Coffee, a walk, a game night'], ['Follow up', 'Text after you meet']]]]);
  G('goodguest', 'Being a Good Guest', 'house', Z.p, 'Bring something. Offer to help.', 'Manners for dinners, parties and staying over.',
    'Leave them glad you came.', [['Tips', [['RSVP', 'And stick to it'], ['Arrive', 'On time, not early'], ['Bring', 'A small gift'], ['Diets', 'Tell them ahead, don’t surprise them'], ['Help', 'Offer to clear plates'], ['Leave', 'Read the room; don’t overstay'], ['Overnight', 'Strip the bed, tidy up'], ['After', 'Thank-you message the next day']]]]);
  G('goodhost', 'Being a Good Host', 'utensils', Z.g, 'Ask about allergies first.', 'Tips for hosting so everyone has a good time, including you.',
    'Guests remember how you made them feel.', [['Tips', [['Ask', 'About allergies and diets'], ['Prep', 'Make-ahead food so you’re not stuck in the kitchen'], ['Welcome', 'Drink in hand within minutes'], ['Introduce', 'Connect guests with something in common'], ['Comfort', 'Show coats, toilets and Wi-Fi'], ['Relax', 'Things will go wrong; laugh it off']]]]);
  G('thankyounote', 'Writing a Thank-You Note', 'mail', Z.y, 'Thank, mention the gift, say how you’ll use it.', 'A simple shape for a thank-you note.',
    'Send within two weeks.', [['Shape', [['Greeting', 'Dear Aunt Rosa,'], ['Thank', 'Thank you so much for the lovely blanket.'], ['Detail', 'It’s already on the sofa, and the cat approves.'], ['Connection', 'It was so good to see you at the party.'], ['Close', 'Love, Sam']]],
      ['Money gifts', [['Say', 'How you’ll use it, not the amount']]]]);
  G('dogbody', 'Dog Body Language', 'dog', Z.am, 'Yawning can mean stress.', 'What a dog’s body is telling you.',
    'Look at the whole dog, not just the tail.', [['Happy', [['Loose, wiggly body', 'Relaxed'], ['Play bow', 'Wants to play'], ['Soft eyes', 'Calm']]], ['Stressed', [['Yawning, lip licking', 'Uneasy'], ['Whale eye', 'Whites of the eyes showing'], ['Tail tucked', 'Scared'], ['Turning away', 'Wants space']]], ['Warning', [['Stiff body, still', 'Back off'], ['Growling', 'Never punish it; it’s a warning'], ['Raised hackles', 'Aroused, not always aggressive']]]]);
  G('catbody', 'Cat Body Language', 'cat', Z.v, 'Slow blink: “I trust you.”', 'What your cat is trying to tell you.',
    'Cats talk with their tail and eyes.', [['Happy', [['Tail up', 'Friendly greeting'], ['Slow blink', 'Trust; blink back'], ['Kneading', 'Content'], ['Belly up', 'Trust, but not always a rub invitation']]], ['Unhappy', [['Tail flicking', 'Annoyed'], ['Ears flat', 'Scared or angry'], ['Puffed tail', 'Frightened'], ['Hiding', 'Stressed or unwell']]]]);
  G('petholidays', 'Pet-Safe Holidays', 'gift', Z.r, 'Tinsel and chocolate: keep away.', 'Holiday hazards for pets, all year.',
    'Most vet emergencies peak around holidays.', [['Holidays', [['Christmas', 'Tinsel, ornaments, chocolate, lilies, tree water'], ['Halloween', 'Sweets, xylitol, costumes, door opening'], ['Fourth of July', 'Fireworks: keep pets in, ID tags on'], ['Thanksgiving', 'Bones, onions, fatty scraps'], ['Easter', 'Lilies (deadly to cats), chocolate, plastic grass']]]]);
  G('seniorpet', 'Senior Pet Care', 'paw-print', Z.br, 'Vet visits twice a year.', 'Looking after an older dog or cat.',
    'Dogs and cats are seniors from about 7 to 10.', [['Care', [['Vet', 'Twice a year, with blood tests'], ['Food', 'Senior diet, watch weight'], ['Joints', 'Ramps, rugs on slippery floors, soft beds'], ['Teeth', 'Dental care matters'], ['Exercise', 'Shorter, gentler, more often']]],
      ['Watch for', [['Drinking more', 'Kidneys or diabetes'], ['Lumps', 'Get them checked'], ['Confusion', 'Can be like dementia']]]]);

  C('postpartum', 'Postpartum Recovery Kit', 'heart', Z.p, 'Pads, peri bottle, snacks.', 'Things to have ready for recovery after giving birth.',
    'Set up a station in the bathroom and by your bed.', [['Recovery', ['Maternity pads', 'Peri bottle', 'Cooling pads', 'Stool softener', 'Comfortable high-waist underwear', 'Pain reliever (ask your doctor)']], ['Feeding', ['Nursing bras', 'Nipple cream', 'Water bottle', 'Snacks within reach']], ['Support', ['Meals in the freezer', 'Someone to call', 'Know signs of postpartum depression']]]);
  C('registry', 'Baby Registry Basics', 'baby', Z.y, 'Car seat, crib, monitor.', 'The basics to put on a baby registry.',
    'Skip gadgets until you know you need them.', [['Must-haves', ['Car seat', 'Crib or bassinet', 'Fitted crib sheets', 'Stroller', 'Diapers and wipes', 'Sleep sacks', 'Baby bath', 'Bottles']], ['Nice to have', ['Baby carrier', 'Monitor', 'Bouncer', 'Play mat', 'White noise machine', 'Breast pump']]]);
  C('movingoutskills', 'Life Skills Before Moving Out', 'key', Z.b, 'Can they do laundry and a budget?', 'Skills to check a young adult has before living on their own.',
    'Practise at home first.', [['Money', ['Make a budget', 'Pay bills on time', 'Use a bank account and card safely', 'Understand credit']], ['Home', ['Cook 5 simple meals', 'Do laundry', 'Clean a bathroom', 'Unclog a toilet', 'Basic toolkit use']], ['Life', ['Book a doctor’s appointment', 'Refill a prescription', 'Read a lease', 'What to do in an emergency']]]);
  C('fallproof', 'Fall-Proofing a Home', 'house', Z.r, 'Grab bars and night lights.', 'Make a home safer for older adults.',
    'Most falls happen at home.', [['Floors', ['Remove loose rugs', 'Clear cords and clutter', 'Non-slip mats in the bath']], ['Light', ['Night lights to the bathroom', 'Switches at both ends of stairs', 'Brighter bulbs']], ['Support', ['Grab bars by toilet and shower', 'Handrails on both sides of stairs', 'Shower chair', 'Raise often-used things to waist height']]]);
  C('assistedliving', 'Moving a Parent to Assisted Living', 'house', Z.k, 'Tour three places.', 'Steps when a parent moves into assisted living.',
    'Include them in every decision you can.', [['Choose', ['Tour at least three places', 'Ask about staff ratios and care levels', 'Read the contract and fees', 'Check inspection reports', 'Eat a meal there']], ['Move', ['Measure the new room', 'Bring familiar things and photos', 'Label clothes', 'Set up medicines with staff']], ['After', ['Visit often at first', 'Meet the staff', 'Check in on how they feel']]]);
  C('caregiverselfcare', 'Caregiver Self-Care', 'heart', Z.te, 'Ask for one hour of help this week.', 'Small ways for caregivers to look after themselves too.',
    'You can’t pour from an empty cup.', [['This week', ['Ask someone for an hour of help', 'Get outside for 15 minutes', 'Eat one proper meal sitting down', 'Call a friend', 'Go to bed on time']], ['Longer term', ['Look into respite care', 'Join a caregiver support group', 'Keep your own doctor appointments', 'Know your limits']]]);
  C('petdies', 'When a Pet Dies', 'paw-print', Z.k, 'Be gentle with yourself.', 'Practical steps and comfort when a pet dies.',
    'Grief for a pet is real grief.', [['Practical', ['Decide burial or cremation', 'Tell the vet and microchip company', 'Cancel pet insurance and deliveries', 'Tell family, especially kids, simply and honestly']], ['Remember', ['Keep their collar or a paw print', 'Make a photo book', 'Plant something', 'Donate food and toys to a shelter']]]);

  P('dogactivities', 'Things to Do with Your Dog', 'dog', Z.am, 'Sniff walk somewhere new.', 'Ideas to keep a dog happy and busy.',
    'A tired dog is a happy dog.', 'Pick one', ['Sniff walk somewhere new', 'Hide treats around the house', 'Teach a new trick', 'Puzzle feeder', 'Dog-friendly café', 'Fetch at the park', 'Hike a dog-friendly trail', 'Swim at a dog beach', 'Playdate with a dog friend', 'Frozen treat in a toy'], 'Add an idea');

  return list;
}
