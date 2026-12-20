// Shelf, part forty-seven: family and friends (occasions, pets, friendships and lists).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf47(doc) {
  const { list, L, G, C, P } = kit(doc, 'people');

  C('proposal', 'Planning a Proposal', 'heart', Z.p, 'Ring size, place, photographer.', 'Steps to plan a marriage proposal.',
    'Make it about them.', [['Plan', ['Find out ring size quietly', 'Choose the ring', 'Pick the place and time', 'Plan what you’ll say', 'Backup plan for weather']], ['Extras', ['Photographer or friend hiding', 'Tell family (or not)', 'Plan a celebration after', 'Insure the ring']]]);
  C('bachelorparty', 'Bachelor or Bachelorette Party', 'party-popper', Z.v, 'Date set, budget agreed.', 'Planning a bachelor or bachelorette party.',
    'Plan around what the guest of honour wants.', [['Plan', ['Ask what they’d like (and don’t want)', 'Pick a date with the wedding party', 'Agree a budget everyone can afford', 'Guest list', 'Book places to stay', 'Plan activities']], ['Before', ['Share costs and collect money', 'Group chat with details', 'Transport sorted']]]);
  C('weddingkit', 'Wedding Day Emergency Kit', 'sparkles', Z.p, 'Safety pins, stain pen, painkillers.', 'Small things that save the day at a wedding.',
    'Give it to someone calm.', [['Fixes', ['Safety pins', 'Sewing kit', 'Stain pen', 'Double-sided tape', 'Clear nail polish', 'Scissors']], ['Comfort', ['Painkillers', 'Plasters for blisters', 'Tissues', 'Snacks and water', 'Flat shoes', 'Deodorant', 'Mints', 'Phone charger']]]);
  C('retirementparty', 'Retirement Party', 'party-popper', Z.o, 'Slideshow and a card everyone signs.', 'Planning a retirement party for a colleague or family member.',
    'Celebrate their career and what’s next.', [['Plan', ['Pick a date and place', 'Guest list (work and family)', 'Invites', 'Food and drinks', 'Gift collection']], ['Touches', ['Photo slideshow', 'Card for everyone to sign', 'A few short speeches', 'Memory book', 'Something for their next adventure']]]);
  C('memorial', 'Planning a Memorial', 'heart', Z.k, 'Choose readings and music.', 'Steps to plan a funeral or memorial service.',
    'Ask for help. You don’t have to do it alone.', [['First', ['Decide burial, cremation or other wishes', 'Choose a funeral home or venue', 'Set a date', 'Tell family and friends']], ['Service', ['Who will speak', 'Readings and music', 'Photos and display', 'Printed programme', 'Flowers or a charity for donations']], ['After', ['Gathering with food', 'Thank-you notes', 'Death certificates (several copies)']]]);
  C('housewarming', 'Housewarming Party', 'house', Z.g, 'Invite the neighbours too.', 'Planning a housewarming.',
    'Keep it simple; the house is the star.', [['Plan', ['Pick a date once boxes are gone', 'Invite friends and neighbours', 'Easy food and drinks', 'Enough chairs or standing room']], ['House', ['Clean the main rooms', 'Clear a spot for coats', 'Toilet paper and hand towels out', 'Close off messy rooms', 'Music']]]);
  C('newkitten', 'Bringing Home a Kitten', 'cat', Z.p, 'Litter box, scratching post, vet.', 'What to get and do before a kitten comes home.',
    'Start in one quiet room.', [['Supplies', ['Litter box and litter', 'Kitten food', 'Food and water bowls', 'Scratching post', 'Carrier', 'Bed', 'Toys', 'Brush']], ['First weeks', ['Vet visit', 'Vaccines', 'Microchip', 'Kitten-proof cords and plants', 'Spay or neuter plan']]]);
  C('rescuedog', 'Bringing Home a Rescue Dog', 'dog', Z.am, 'Give them a quiet space.', 'Helping a rescue dog settle in.',
    'The 3-3-3 rule: 3 days, 3 weeks, 3 months to settle.', [['Before', ['Crate or bed in a quiet spot', 'Food (same as the shelter at first)', 'Lead, collar and ID tag', 'Bowls, toys, poo bags', 'Baby gates']], ['First weeks', ['Keep things calm and routine', 'Short walks', 'Vet visit', 'Update the microchip', 'Don’t rush meeting people and dogs', 'Find a positive trainer']]]);
  C('dogwalkbag', 'Dog Walk Bag', 'dog', Z.br, 'Poo bags, treats, water.', 'What to bring on a dog walk.',
    'Hang it by the door.', [['Always', ['Poo bags', 'Lead and collar with tag', 'Treats', 'Phone']], ['Longer walks', ['Water and bowl', 'Towel', 'Light for dark evenings', 'Tick remover']]]);
  C('petemergencykit', 'Pet Emergency Kit', 'paw-print', Z.r, '3 days of food and meds.', 'An emergency kit for pets, for storms or evacuations.',
    'Keep it with your own emergency kit.', [['Kit', ['3 days of food and water', 'Medicines', 'Copies of vet records', 'Recent photo of your pet', 'Lead and carrier', 'Litter and tray (cats)', 'Blanket', 'Vet and microchip numbers']]]);

  G('sympathycard', 'What to Write in a Sympathy Card', 'mail', Z.k, '“I’m so sorry. I’m thinking of you.”', 'Kind words for a sympathy card, and what to avoid.',
    'Short and sincere is enough.', [['Say', [['Simple', 'I’m so sorry for your loss.'], ['Thinking of you', 'Thinking of you and your family.'], ['A memory', 'I’ll always remember how she…'], ['Offer help', 'I’ll drop off dinner on Tuesday.']]],
      ['Avoid', [['“Everything happens for a reason”', ''], ['“I know how you feel”', ''], ['“At least…”', ''], ['“Let me know if you need anything”', 'Offer something specific instead']]]]);
  G('cardmessages', 'What to Write in a Card', 'mail', Z.p, 'Wedding: “Wishing you a lifetime of love.”', 'Card message ideas for birthdays, weddings, babies and more.',
    'A short personal line beats a long generic one.', [['Messages', [['Birthday', 'Hope your year is as great as you are.'], ['Wedding', 'Wishing you a lifetime of love and laughter.'], ['New baby', 'Welcome to the world, little one!'], ['Graduation', 'So proud of you. The world is lucky to have you.'], ['Get well', 'Sending you healing thoughts.'], ['Thank you', 'Thank you so much; it meant a lot.'], ['Retirement', 'Enjoy every minute of what’s next.'], ['Moving away', 'We’ll miss you. Visit soon!']]]]);
  G('toast', 'Giving a Toast', 'mic', Z.y, 'Two minutes. One story. Raise a glass.', 'How to give a short, good toast at a wedding or party.',
    'Keep it under 3 minutes.', [['Shape', [['Start', 'Who you are and how you know them'], ['Story', 'One short, kind story'], ['Turn', 'What makes them special'], ['End', '“Please raise your glasses to…”']]],
      ['Tips', [['Practise', 'Out loud, a few times'], ['Notes', 'A card is fine'], ['Avoid', 'Exes, in-jokes, too many drinks first']]]]);
  G('apologise', 'How to Apologise', 'heart', Z.r, 'Say sorry, own it, fix it.', 'The parts of a real apology.',
    'No “but”.', [['Parts', [['Say it', '“I’m sorry.”'], ['Name it', '“…that I snapped at you.”'], ['Own it', 'No excuses or “if you were upset”'], ['Understand', '“That must have hurt.”'], ['Fix it', '“Next time I’ll…” and do it'], ['Give time', 'They don’t have to forgive straight away']]]]);
  G('listening', 'Being a Good Listener', 'message-circle', Z.te, 'Ask, then really listen.', 'Simple habits that make people feel heard.',
    'Listen to understand, not to reply.', [['Habits', [['Put the phone away', ''], ['Ask open questions', '“How did that feel?”'], ['Don’t jump in', 'Let them finish'], ['Reflect back', '“It sounds like you felt…”'], ['Ask what they need', '“Do you want advice or just to vent?”'], ['Don’t top it', 'Skip “that happened to me too, but worse”']]]]);
  G('lovelanguages', 'Love Languages', 'heart', Z.p, 'Acts of service: doing the dishes.', 'Five ways people tend to feel loved, from the popular book.',
    'Ask your people which ones matter most to them.', [['Languages', [['Words of affirmation', 'Compliments, notes, saying it out loud'], ['Quality time', 'Full attention, no phones'], ['Acts of service', 'Doing things to help'], ['Gifts', 'Thoughtful tokens'], ['Physical touch', 'Hugs, hand holding']]]]);
  G('arguefair', 'Arguing Fairly', 'users', Z.v, 'One topic at a time.', 'Ground rules for disagreements with a partner or family.',
    'You’re on the same team.', [['Rules', [['One issue at a time', 'No bringing up the past'], ['“I” statements', '“I feel…” not “You always…”'], ['No name-calling', ''], ['Take a break', 'If it heats up, pause 20 minutes'], ['Listen', 'Repeat back what you heard'], ['Find a fix', 'What can each of us do?']]]]);

  P('giftshim', 'Gifts for Him', 'gift', Z.b, 'A nice multitool.', 'Gift ideas for dads, partners, brothers and friends.',
    'Something he’d use.', 'Pick a gift', ['Multitool', 'Good socks', 'Coffee or tea gift set', 'A book in his favourite genre', 'Tickets to a game', 'Wireless earbuds', 'Grilling tools', 'A nice wallet', 'Experience day', 'Framed photo'], 'Add an idea');
  P('giftsher', 'Gifts for Her', 'gift', Z.p, 'A cosy blanket.', 'Gift ideas for mums, partners, sisters and friends.',
    'Something she’d love.', 'Pick a gift', ['Cosy blanket', 'Spa day or massage', 'Jewellery', 'Cookbook', 'Plant and pretty pot', 'Concert tickets', 'Nice candle set', 'Photo book', 'Silk pillowcase', 'Class she’d enjoy'], 'Add an idea');
  P('giftsteens', 'Gifts for Teens', 'gift', Z.v, 'Gift card plus their favourite snack.', 'Gift ideas teenagers actually like.',
    'When in doubt: experiences or gift cards.', 'Pick a gift', ['Gift card and snacks', 'Portable speaker', 'Hoodie', 'Concert tickets', 'Polaroid camera', 'LED lights', 'Water bottle they’ll show off', 'Book series', 'Escape room trip', 'Phone accessories'], 'Add an idea');
  P('giftsgrandparents', 'Gifts for Grandparents', 'gift', Z.br, 'Photo calendar of the grandkids.', 'Gift ideas grandparents treasure.',
    'Time with family is the best gift.', 'Pick a gift', ['Photo calendar', 'Digital photo frame', 'Kids’ handprint art', 'Recorded video message', 'A day out together', 'Cosy slippers', 'Favourite treats basket', 'Family recipe book', 'Garden gift', 'Letter from each grandchild'], 'Add an idea');
  P('hostgifts', 'Host Gifts', 'gift', Z.g, 'Fancy olive oil.', 'Small gifts to bring when visiting someone’s home.',
    'Something they don’t have to deal with right away.', 'Pick a gift', ['Good olive oil', 'Bottle of wine', 'Flowers already in a vase', 'Local honey', 'Fancy chocolates', 'Candle', 'Tea towels', 'Coffee beans', 'Small plant', 'Breakfast treats for tomorrow'], 'Add an idea');
  P('hangouts', 'Friend Hangout Ideas', 'users', Z.te, 'Trivia night at a pub.', 'Things to do with friends besides dinner.',
    'Something new together.', 'Pick one', ['Pub trivia', 'Cook-off', 'Hike and brunch', 'Board game night', 'Pottery class', 'Bowling', 'Karaoke', 'Picnic in the park', 'Go-karts', 'Volunteer together'], 'Add an idea');
  P('birthdayideas', 'Birthday Celebration Ideas', 'cake', Z.r, 'Breakfast in bed and a surprise.', 'Ways to make someone’s birthday special.',
    'Make them feel celebrated.', 'Pick one', ['Breakfast in bed', 'Surprise dinner with friends', 'A day of their favourite things', 'Video messages from friends', 'Decorate their desk or door', 'Experience gift', 'Scavenger hunt to the gift', 'Their favourite cake, homemade', 'A letter of reasons you love them', 'Day trip somewhere new'], 'Add an idea');

  L('partyinvites', 'Party Invites', 'party-popper', Z.p, 'Sam’s party Saturday, gift bought.', 'Kids’ birthday parties they’re invited to, RSVPs and gifts.',
    [['n', 'Whose party'], ['d', 'Date', 'date'], ['w', 'Where'], ['g', 'Gift']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'rsvp', on: 'RSVP’d', note: 'RSVP’d' }, seed: [{ n: 'Sam (Leo’s class)', d: D(6), w: 'Trampoline park', g: 'Lego' }] });
  L('bedtimebooks', 'Bedtime Books', 'book-open', Z.v, '84 books read together.', 'Books you’ve read together at bedtime, and favourites.',
    [['n', 'Book'], ['r', 'How they liked it', 'stars']], { right: 'r', count: '# books read', seed: [{ n: 'The Gruffalo', r: 5 }] });
  L('signups', 'Sign-Up Deadlines', 'calendar', Z.o, 'Soccer registration closes Friday.', 'Registration deadlines for sports, camps, classes and school things.',
    [['n', 'What'], ['d', 'Deadline', 'date'], ['a', 'Cost', 'money']], { sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Signed up', note: 'Signed up' }, seed: [{ n: 'Spring soccer', d: D(4), a: 120 }] });
  L('kidsgoals', 'Kids’ Goals', 'target', Z.g, 'Leo: ride without training wheels.', 'Goals each child is working towards, big or small.',
    [['n', 'Goal'], ['w', 'Who']], { group: 'w', toggle: { k: 'done', on: 'Done!', note: 'Done' }, seed: [{ n: 'Ride without training wheels', w: 'Leo' }, { n: 'Read a chapter book', w: 'Maya' }] });
  L('familystories', 'Family Stories', 'book-open', Z.br, 'How Grandpa met Grandma.', 'Stories from older relatives, written down so they’re never lost.',
    [['n', 'Story'], ['w', 'Told by'], ['t', 'The story', 'text']], { count: '# stories saved', seed: [{ n: 'How they met', w: 'Grandma', t: 'At a dance in 1962…' }] });
  L('groupgifts', 'Group Gifts', 'gift', Z.y, '$160 collected for the teacher.', 'Who has chipped in for a group gift.',
    [['n', 'Person'], ['a', 'Amount', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# people, $ pledged' }, seed: [{ n: 'Jess', a: 20 }, { n: 'Omar', a: 20 }] });
  L('petmeds', 'Pet Medications', 'pill', Z.r, 'Thyroid pill twice daily.', 'Medicines your pets take, the dose and when to refill.',
    [['n', 'Medicine'], ['p', 'Pet'], ['dose', 'Dose and timing'], ['d', 'Refill by', 'date']], { sort: { k: 'd' }, dueIn: 'd', seed: [{ n: 'Thyroid tablet', p: 'Milo', dose: '1 twice daily', d: D(12) }] });
  L('promises', 'Things I Promised', 'heart', Z.p, 'Take Maya to the zoo.', 'Things you promised to people, so you keep your word.',
    [['n', 'Promise'], ['w', 'To'], ['d', 'By', 'date']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Kept', note: 'Kept' }, seed: [{ n: 'Zoo trip', w: 'Maya', d: D(20) }] });
  L('favours', 'Favours', 'repeat', Z.te, 'Owe Jen for the airport run.', 'Favours people did for you, and ones you owe back.',
    [['n', 'Favour'], ['w', 'Who'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, toggle: { k: 'done', on: 'Returned', note: 'Returned' }, seed: [{ n: 'Airport run', w: 'Jen', d: D(-10) }] });
  L('friendrecs', 'Friends’ Recommendations', 'star', Z.y, 'Mo says watch “Severance”.', 'Books, shows, places and products friends tell you to try.',
    [['n', 'What'], ['w', 'From'], ['t', 'Type']], { group: 't', toggle: { k: 'done', on: 'Tried', note: 'Tried' }, seed: [{ n: 'Severance', w: 'Mo', t: 'Shows' }, { n: 'Project Hail Mary', w: 'Dana', t: 'Books' }] });
  L('fundraiser', 'Fundraiser Orders', 'receipt', Z.g, '14 orders, $280 raised.', 'Who ordered what from a school or team fundraiser, and who’s paid.',
    [['n', 'Who'], ['o', 'Order'], ['a', 'Amount', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# orders, $ in all' }, seed: [{ n: 'Aunt Sue', o: '2 cookie dough', a: 36 }] });
  L('teamroster', 'Team Roster', 'users', Z.b, '14 players, 2 goalies.', 'For coaches and team parents: players, numbers and a parent’s phone.',
    [['n', 'Player'], ['no', 'Number', 'number'], ['p', 'Parent phone', 'tel']], { sort: { k: 'no' }, count: '# players', seed: [{ n: 'Ava', no: 4, p: '' }] });
  L('badges', 'Badges Earned', 'trophy', Z.am, '9 badges this year.', 'Scout badges, swim levels and other awards kids earn.',
    [['n', 'Badge or award'], ['w', 'Who'], ['d', 'Earned', 'date']], { sort: { k: 'd', desc: true }, count: '# badges', seed: [{ n: 'First aid badge', w: 'Leo', d: D(-30) }] });

  return list;
}
