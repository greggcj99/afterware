// Shelf, part twenty-six: family and friends (gatherings, family, pets).
import { records, checklist, ref, picker } from './engines.js';
import { D, shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf26(doc) {
  const { list, A } = shelfOf(doc);

  A('reunion', 'people', 'Family Reunion', 'users', '#3f7d3a', 'Venue booked, 42 coming.',
    'A checklist for planning a family reunion.',
    'family reunion planning checklist venue invitations food activities',
    checklist({ key: 'reunion', title: 'Family Reunion', sub: 'Start 6 months out.', sections: [
      ['Early', ['Pick a date', 'Book a place', 'Make a contact list', 'Send save-the-dates']],
      ['Closer', ['Plan meals or potluck', 'Games for kids', 'Name tags', 'Family photo time']],
      ['Keepsakes', ['Shared photo album', 'Family tree to fill in', 'Group photo']]] }));

  A('mealtrain', 'people', 'Meal Train', 'utensils', '#ea7a24', 'Lasagna on Tuesday from the Lees.',
    'Organise meals for a friend with a new baby, an illness or a loss: who brings what, on which day.',
    'meal train schedule new baby sick friend bring dinner sign up',
    records({ key: 'mealtrain', title: 'Meal Train', fields: [['n', 'Who'], ['d', 'Date', 'date'], ['m', 'Meal']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# meals', empty: 'Add a meal.',
      seed: [{ n: 'The Lees', d: D(1), m: 'Lasagna' }, { n: 'Priya', d: D(3), m: 'Soup and bread' }, { n: 'Us', d: D(5), m: 'Tacos' }] }));

  A('afterdeath', 'people', 'When Someone Dies', 'heart', '#23201b', 'One step at a time.',
    'The practical steps after a loved one dies, in rough order. Take your time, and ask for help.',
    'when someone dies checklist death funeral steps estate notify practical',
    checklist({ key: 'afterdeath', title: 'When Someone Dies', sub: 'Go gently. Others can help with much of this.', sections: [
      ['First days', ['Tell close family and friends', 'Contact a funeral home', 'Find the will', 'Order death certificates (several copies)']],
      ['First weeks', ['Plan the service', 'Write an obituary', 'Tell their employer', 'Tell Social Security', 'Secure the home and car']],
      ['Later', ['Contact banks and insurers', 'Cancel subscriptions and phone', 'Close social media', 'Executor handles the estate']]] }));

  A('visitschedule', 'people', 'Visit Schedule', 'calendar', '#c2417a', 'Grandma: Tue, Thu and Sun.',
    'Who is visiting a relative in care or hospital, and when, so they always have company.',
    'visit schedule relative care home hospital family rota visiting',
    records({ key: 'visitschedule', title: 'Visit Schedule', fields: [['n', 'Who'], ['d', 'Date', 'date'], ['note', 'Bring or ask about']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# visits', empty: 'Add a visit.',
      seed: [{ n: 'Me', d: D(1), note: 'Bring photos' }, { n: 'Aunt Rose', d: D(3), note: '' }, { n: 'Sam', d: D(6), note: 'Ask about meds' }] }));

  A('agingparent', 'people', 'Aging Parent Checklist', 'heart-pulse', '#0e7490', 'Grab bars in the bathroom.',
    'Things to sort out as parents get older: safety at home, papers and support.',
    'aging parent checklist elderly safety home care papers support',
    checklist({ key: 'agingparent', title: 'Aging Parent Checklist', sub: 'Talk it over with them.', sections: [
      ['Home safety', ['Grab bars in the bathroom', 'Night lights', 'No loose rugs', 'Medical alert button']],
      ['Papers', ['Power of attorney', 'Healthcare proxy', 'List of doctors and medicines', 'Where the will is']],
      ['Support', ['Who checks in, and how often', 'Help with driving', 'Meal help']]] }));

  A('anniversarygifts', 'people', 'Anniversary Gifts by Year', 'gift', '#d93f4c', '10th: tin.',
    'The traditional anniversary gift for each year.',
    'anniversary gifts by year traditional paper cotton leather tin silver gold',
    ref({ title: 'Anniversary Gifts by Year', sub: 'Traditional.', sections: [
      ['Years', [['1st', 'Paper'], ['2nd', 'Cotton'], ['3rd', 'Leather'], ['4th', 'Fruit or flowers'], ['5th', 'Wood'], ['6th', 'Iron'], ['7th', 'Wool or copper'], ['8th', 'Bronze'], ['9th', 'Pottery'], ['10th', 'Tin'], ['15th', 'Crystal'], ['20th', 'China'], ['25th', 'Silver'], ['30th', 'Pearl'], ['40th', 'Ruby'], ['50th', 'Gold'], ['60th', 'Diamond']]]] }));

  A('weddingvendors', 'people', 'Wedding Vendors', 'phone', '#c2417a', 'Florist deposit paid.',
    'Every wedding vendor with their contact, price and deposit status.',
    'wedding vendors contacts florist photographer caterer dj deposit',
    records({ key: 'weddingvendors', title: 'Wedding Vendors', fields: [['n', 'Vendor'], ['p', 'Phone', 'tel'], ['a', 'Price', 'money']], right: 'a', toggle: { k: 'paid', on: 'Deposit paid', note: 'Deposit paid' }, count: '# vendors', empty: 'Add a vendor.',
      seed: [{ n: 'Photographer', p: '555-0110', a: 2800 }, { n: 'Florist', p: '555-0134', a: 1200 }, { n: 'DJ', p: '555-0177', a: 900 }] }));

  A('weddingtimeline', 'people', 'Wedding Day Timeline', 'clock', '#6550e8', 'Ceremony at 4, first dance 6:30.',
    'The wedding day hour by hour, to share with the wedding party.',
    'wedding day timeline schedule ceremony reception order of events',
    records({ key: 'weddingtimeline', title: 'Wedding Day Timeline', fields: [['t', 'Time', 'time'], ['n', 'What']], sort: { k: 't' }, count: '# moments', empty: 'Add a moment.',
      seed: [{ t: '13:00', n: 'Hair and makeup done' }, { t: '15:00', n: 'Photos' }, { t: '16:00', n: 'Ceremony' }, { t: '17:00', n: 'Cocktail hour' }, { t: '18:30', n: 'First dance' }] }));

  A('showergames', 'people', 'Shower Games', 'party-popper', '#ea7a24', 'Guess the bump size.',
    'Easy games for baby and wedding showers.',
    'shower games baby shower bridal shower party games ideas',
    ref({ title: 'Shower Games', sub: 'Pick two or three.', sections: [
      ['Baby shower', [['Guess the bump', 'Cut string to guess around the belly'], ['Baby photos', 'Match guests to baby pictures'], ['Advice cards', 'Tips for the new parents'], ['Name that tune', 'Lullabies, hummed']]],
      ['Bridal shower', [['How well do you know the bride?', 'Quiz'], ['Toilet paper dress', 'Teams make a dress'], ['Date night jar', 'Each guest writes an idea']]]] }));

  A('kidspartygames', 'people', 'Kids’ Party Games', 'party-popper', '#c2417a', 'Musical statues, then the piñata.',
    'Classic party games for kids, with what you need.',
    'kids party games birthday musical chairs pass the parcel ideas',
    ref({ title: 'Kids’ Party Games', sub: 'Game · what you need.', sections: [
      ['Games', [['Musical statues', 'Music'], ['Pass the parcel', 'Prize wrapped in many layers'], ['Treasure hunt', 'Clues and a prize'], ['Freeze tag', 'Space to run'], ['Egg and spoon race', 'Spoons, eggs or potatoes'], ['Pin the tail', 'Poster and blindfold'], ['Limbo', 'A broom and music']]]] }));

  A('bookclub', 'people', 'Book Club', 'book-open', '#7c5a3a', 'Next: at Ana’s, on the 14th.',
    'Your book club’s books, dates and hosts.',
    'book club books schedule host meeting dates reading group',
    records({ key: 'bookclub', title: 'Book Club', fields: [['n', 'Book'], ['d', 'Meeting', 'date'], ['h', 'Host']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# books', empty: 'Add a book.',
      seed: [{ n: 'Lessons in Chemistry', d: D(14), h: 'Ana' }, { n: 'The Midnight Library', d: D(-16), h: 'Kim' }] }));

  A('bookclubqs', 'people', 'Book Club Questions', 'message-circle', '#4338ca', 'Who changed the most?',
    'Questions that work for almost any book.',
    'book club questions discussion any book reading group talk',
    ref({ title: 'Book Club Questions', sub: 'Work for most books.', sections: [
      ['Questions', [['First', 'Did you like it? Why or why not?'], ['Character', 'Who would you want to meet?'], ['Change', 'Who changed the most?'], ['Moment', 'Which scene stuck with you?'], ['Title', 'Why this title?'], ['Ending', 'How would you change the ending?'], ['Film', 'Who would you cast?']]]] }));

  A('supperclub', 'people', 'Supper Club', 'utensils', '#b45309', 'Our turn in March.',
    'A rotating dinner with friends: whose turn to host, and the theme.',
    'supper club dinner club rotating host friends theme schedule',
    records({ key: 'supperclub', title: 'Supper Club', fields: [['n', 'Host'], ['d', 'Date', 'date'], ['t', 'Theme']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# dinners', empty: 'Add a dinner.',
      seed: [{ n: 'The Parks', d: D(20), t: 'Korean BBQ' }, { n: 'Us', d: D(80), t: 'Italian' }] }));

  A('peoplenotes', 'people', 'People Notes', 'notebook', '#0f8a7e', 'Dan’s wife is Mia, kids Jo and Ben.',
    'Little things to remember about people: partners’ and kids’ names, pets, what they’re up to.',
    'people notes remember names partners kids pets coworkers friends details',
    records({ key: 'peoplenotes', title: 'People Notes', fields: [['n', 'Person'], ['note', 'Remember']], sort: { k: 'n' }, count: '# people', empty: 'Add a person.',
      seed: [{ n: 'Dan (work)', note: 'Wife Mia, kids Jo and Ben, runs marathons' }, { n: 'Mrs Ortiz (next door)', note: 'Dog called Biscuit' }] }));

  A('kindness', 'people', 'Kindness Ideas', 'heart', '#d93f4c', 'Text someone a memory.',
    'Small kind things to do for others. Tap for one.',
    'kindness ideas random acts of kindness good deeds small kind things',
    picker({ key: 'kindness', title: 'Kindness Ideas', sub: 'Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Text someone a happy memory', 'Leave a nice review', 'Bake for a neighbour', 'Write a thank-you note', 'Pay for the coffee behind you', 'Call a grandparent', 'Donate old coats', 'Compliment a stranger', 'Help someone carry groceries', 'Bring in a neighbour’s bins'] }));

  A('dogfoods', 'people', 'Foods Dogs Can’t Eat', 'dog', '#d93f4c', 'Grapes are toxic to dogs.',
    'Common foods that are dangerous for dogs, and ones that are fine.',
    'foods dogs cant eat toxic grapes chocolate xylitol onions safe dog food',
    ref({ title: 'Foods Dogs Can’t Eat', sub: 'If your dog eats one, call your vet.', note: 'ASPCA Poison Control (US): 888-426-4435.', sections: [
      ['Dangerous', [['Chocolate', 'Especially dark'], ['Grapes and raisins', 'Kidney damage'], ['Xylitol', 'In sugar-free gum, some peanut butter'], ['Onions and garlic', 'Any form'], ['Macadamia nuts', ''], ['Alcohol and caffeine', ''], ['Cooked bones', 'Splinter']]],
      ['Usually fine', [['Carrots', ''], ['Plain cooked chicken', ''], ['Apples (no seeds)', ''], ['Plain peanut butter', 'Check it has no xylitol'], ['Pumpkin', 'Plain']]]] }));

  A('catplants', 'people', 'Plants and Cats', 'cat', '#3f7d3a', 'Lilies are deadly to cats.',
    'Houseplants and flowers that are toxic to cats, and safe ones.',
    'toxic plants cats lilies safe houseplants pet friendly poisonous',
    ref({ title: 'Plants and Cats', sub: 'If your cat chews one, call your vet.', sections: [
      ['Toxic', [['Lilies', 'Very dangerous, even the pollen'], ['Pothos', ''], ['Peace lily', ''], ['Aloe', ''], ['Sago palm', 'Very dangerous'], ['Tulips and daffodils', '']]],
      ['Safe', [['Spider plant', ''], ['Boston fern', ''], ['Calathea', ''], ['Cat grass', ''], ['Orchids', ''], ['Parlor palm', '']]]] }));

  A('fleaheartworm', 'people', 'Flea and Heartworm', 'paw-print', '#ea7a24', 'Heartworm pill due in 4 days.',
    'Monthly flea, tick and heartworm doses for each pet, with the next due date.',
    'flea tick heartworm monthly dose pet medicine reminder dog cat',
    records({ key: 'fleaheartworm', title: 'Flea and Heartworm', fields: [['n', 'Medicine'], ['p', 'Pet'], ['d', 'Next dose', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Given', note: 'Given' }, count: '# doses', empty: 'Add a medicine.',
      seed: [{ n: 'Heartworm chew', p: 'Biscuit', d: D(4) }, { n: 'Flea drops', p: 'Biscuit', d: D(11) }, { n: 'Flea drops', p: 'Luna', d: D(11) }] }));

  A('catage', 'people', 'Cat Age', 'cat', '#6550e8', 'A 10-year-old cat is about 56.',
    'Your cat’s age in human years.',
    'cat age human years calculator how old is my cat',
    calc('catage', 'Cat Age', 'A common vet chart.',
      f('y', 'Cat’s age (years)', 10, undefined, true),
      M('h', 'In human years'),
      `function go() { const y = v('y'); const h = y <= 1 ? y * 15 : y <= 2 ? 15 + (y - 1) * 9 : 24 + (y - 2) * 4; put('h', num(h, 0)); }`));

  A('petnames', 'people', 'Pet Name Ideas', 'paw-print', '#c2417a', 'How about “Waffles”?',
    'Name ideas for a new pet. Tap for one, and add your own favourites.',
    'pet name ideas dog cat puppy kitten names random',
    picker({ key: 'petnames', title: 'Pet Name Ideas', sub: 'Tap for a name.', button: 'Suggest a name', placeholder: 'Add a name', items: ['Waffles', 'Luna', 'Biscuit', 'Milo', 'Pepper', 'Juniper', 'Bear', 'Olive', 'Teddy', 'Maple', 'Ziggy', 'Pickles', 'Rosie', 'Scout'] }));

  A('lostpet', 'people', 'Lost Pet Steps', 'map-pin', '#d93f4c', 'Call the shelters first.',
    'What to do right away if your pet goes missing.',
    'lost pet steps missing dog cat what to do shelters flyers microchip',
    checklist({ key: 'lostpet', title: 'Lost Pet Steps', sub: 'Most pets are found close to home.', sections: [
      ['Right away', ['Search nearby, calling their name', 'Leave their bed and food outside', 'Call the microchip company', 'Call local shelters and vets']],
      ['Spread the word', ['Post on neighbourhood apps', 'Print flyers with a clear photo', 'Ask neighbours to check sheds']],
      ['Keep going', ['Visit shelters in person', 'Check found-pet posts daily']]] }));

  A('petgrooming', 'people', 'Pet Grooming', 'scissors', '#0f8a7e', 'Nails due Saturday.',
    'Baths, nail trims and grooming appointments for each pet.',
    'pet grooming nails bath haircut schedule dog cat appointments',
    records({ key: 'petgrooming', title: 'Pet Grooming', fields: [['n', 'What'], ['p', 'Pet'], ['d', 'Next', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Done', note: 'Done' }, count: '# jobs', empty: 'Add a job.',
      seed: [{ n: 'Nail trim', p: 'Biscuit', d: D(3) }, { n: 'Groomer', p: 'Biscuit', d: D(25) }, { n: 'Brush teeth', p: 'Luna', d: D(1) }] }));

  A('eggcount', 'people', 'Egg Count', 'sun', '#ca8a04', '5 eggs today, 31 this week.',
    'How many eggs your backyard hens laid each day.',
    'egg count chickens hens backyard laying log daily',
    records({ key: 'eggcount', title: 'Egg Count', fields: [['d', 'Date', 'date'], ['e', 'Eggs', 'number', ' eggs']], sort: { k: 'd', desc: true }, total: { k: 'e', label: '# days, $ eggs' }, empty: 'Log today’s eggs.',
      seed: [{ d: D(0), e: 5 }, { d: D(-1), e: 4 }, { d: D(-2), e: 5 }] }));

  A('traditions', 'people', 'Family Traditions', 'star', '#d93f4c', 'Pancakes on birthday mornings.',
    'Your family’s traditions, so they get passed on.',
    'family traditions holidays birthdays rituals keep pass on',
    records({ key: 'traditions', title: 'Family Traditions', fields: [['n', 'Tradition'], ['w', 'When']], group: 'w', count: '# traditions', empty: 'Add a tradition.',
      seed: [{ n: 'Pancakes for breakfast', w: 'Birthdays' }, { n: 'New pyjamas', w: 'Christmas Eve' }, { n: 'First-day-of-school photo', w: 'September' }] }));

  A('grandparentqs', 'people', 'Questions for Grandparents', 'message-circle', '#7c5a3a', 'How did you two meet?',
    'Questions to ask grandparents and older relatives about their lives, before the stories are lost.',
    'questions for grandparents family history stories interview elders',
    ref({ title: 'Questions for Grandparents', sub: 'Record the answers if they’re happy to.', sections: [
      ['Growing up', [['Home', 'What was your house like?'], ['School', 'What was school like?'], ['Fun', 'What did you do for fun?']]],
      ['Life', [['Love', 'How did you meet?'], ['Work', 'What was your first job?'], ['Proud', 'What are you most proud of?'], ['Advice', 'What advice would you give me?']]]] }));

  A('medhistory', 'people', 'Family Health History', 'heart-pulse', '#0e7490', 'Grandad: heart disease at 60.',
    'Health conditions in your family, which doctors often ask about.',
    'family medical history health conditions relatives doctor genetic',
    records({ key: 'medhistory', title: 'Family Health History', fields: [['n', 'Condition'], ['w', 'Who'], ['a', 'Age it started']], group: 'w', count: '# conditions', empty: 'Add a condition.',
      seed: [{ n: 'Heart disease', w: 'Grandad (Dad’s side)', a: '60' }, { n: 'Type 2 diabetes', w: 'Mum', a: '55' }] }));

  A('familyvolunteer', 'people', 'Family Volunteering', 'heart', '#3f7d3a', 'Pack food at the food bank.',
    'Ways to volunteer together as a family. Tap for one.',
    'family volunteering ideas kids community service help together',
    picker({ key: 'familyvolunteer', title: 'Family Volunteering', sub: 'Tap for an idea.', button: 'Pick one', placeholder: 'Add an idea', items: ['Pack boxes at the food bank', 'Park or beach clean-up', 'Walk dogs at the shelter', 'Make cards for a care home', 'Collect coats', 'Bake for a fundraiser', 'Plant trees', 'Help an elderly neighbour'] }));

  A('thankyougifts', 'people', 'Small Thank-You Gifts', 'gift', '#ca8a04', 'A nice candle and a card.',
    'Small gift ideas for a host, a helper or a neighbour. Tap for one.',
    'thank you gifts small hostess gift ideas neighbour helper',
    picker({ key: 'thankyougifts', title: 'Small Thank-You Gifts', sub: 'Tap for one.', button: 'Pick a gift', placeholder: 'Add an idea', items: ['Flowers', 'Homemade cookies', 'A nice candle', 'Coffee gift card', 'A plant', 'Good chocolate', 'Fancy jam', 'A handwritten card', 'Bottle of olive oil'] }));

  A('giftamounts', 'people', 'Gift Amounts', 'wallet', '#2f6fe4', 'Coworker’s wedding: about $100.',
    'Typical amounts people give for weddings, graduations, babies and more. Give what you can.',
    'gift amounts how much to give wedding graduation baby shower cash etiquette',
    ref({ title: 'Gift Amounts', sub: 'Rough US guide. Give what you can.', sections: [
      ['Weddings', [['Coworker or acquaintance', '$50–100'], ['Friend', '$100–150'], ['Close family', '$150+']]],
      ['Other', [['Graduation', '$25–100'], ['Baby shower', '$30–75'], ['Kid’s birthday party', '$20–30'], ['Retirement', '$25–50']]]] }));

  A('invitations', 'people', 'Invitations', 'mail', '#c2417a', 'RSVP to the Lees by Friday.',
    'Events you’re invited to, the RSVP date and whether you’ve answered.',
    'invitations rsvp events invited reply weddings parties due',
    records({ key: 'invitations', title: 'Invitations', fields: [['n', 'Event'], ['d', 'RSVP by', 'date'], ['e', 'Event date', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Replied', note: 'Replied' }, count: '# invitations', empty: 'Add an invitation.',
      seed: [{ n: 'Lees’ 40th', d: D(3), e: D(20) }, { n: 'Cousin’s wedding', d: D(30), e: D(90) }] }));

  A('costumes', 'people', 'Halloween Costumes', 'sparkles', '#ea7a24', 'Maya: astronaut. Leo: dinosaur.',
    'Costume plans for each person, and what’s still needed.',
    'halloween costumes plan kids family what to buy make',
    records({ key: 'costumes', title: 'Halloween Costumes', fields: [['n', 'Who'], ['c', 'Costume'], ['need', 'Still need']], toggle: { k: 'done', on: 'Ready', note: 'Ready' }, count: '# costumes, % ready', empty: 'Add a costume.',
      seed: [{ n: 'Maya', c: 'Astronaut', need: 'Helmet' }, { n: 'Leo', c: 'Dinosaur', need: '' }] }));

  A('trickortreat', 'people', 'Trick-or-Treat', 'moon', '#23201b', 'Reflective tape: check.',
    'A safety checklist for trick-or-treating.',
    'trick or treat halloween safety checklist kids night',
    checklist({ key: 'trickortreat', title: 'Trick-or-Treat', sub: 'Before you head out.', sections: [
      ['Safety', ['Flashlight or glow sticks', 'Reflective tape on costumes', 'Masks they can see through', 'Phone charged', 'Agree on a route and time']],
      ['After', ['Check the candy', 'Watch for allergies', 'Bowl out for others']]] }));

  A('kidwishlists', 'people', 'Kids’ Wish Lists', 'gift', '#d93f4c', 'Maya wants a scooter.',
    'What each child is wishing for, for birthdays and holidays, ticked off when bought.',
    'kids wish lists christmas birthday presents want list children',
    records({ key: 'kidwishlists', title: 'Kids’ Wish Lists', fields: [['n', 'Wish'], ['k', 'Child'], ['a', 'Price', 'money']], group: 'k', right: 'a', toggle: { k: 'got', on: 'Bought', note: 'Bought' }, count: '# wishes', empty: 'Add a wish.',
      seed: [{ n: 'Scooter', k: 'Maya', a: 60 }, { n: 'Art set', k: 'Maya', a: 25 }, { n: 'Dinosaur book', k: 'Leo', a: 15 }] }));

  A('stockingstuffers', 'people', 'Stocking Stuffers', 'gift', '#3f7d3a', '4 for each stocking.',
    'Small things for each person’s stocking, so they come out even.',
    'stocking stuffers christmas small gifts each person even list',
    records({ key: 'stockingstuffers', title: 'Stocking Stuffers', fields: [['n', 'Item'], ['k', 'For']], group: 'k', count: '# stuffers', empty: 'Add a stuffer.',
      seed: [{ n: 'Lip balm', k: 'Maya' }, { n: 'Socks', k: 'Maya' }, { n: 'Mini puzzle', k: 'Leo' }, { n: 'Socks', k: 'Leo' }] }));

  A('holidayplans', 'people', 'Holiday Plans', 'calendar', '#6550e8', 'Christmas Eve at Mum’s.',
    'Where everyone is for each holiday, and who’s hosting.',
    'holiday plans where who hosting christmas thanksgiving family schedule',
    records({ key: 'holidayplans', title: 'Holiday Plans', fields: [['n', 'Holiday'], ['d', 'Date', 'date'], ['w', 'Where, who hosts']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Christmas Eve', d: D(5), w: 'Mum’s' }, { n: 'Christmas Day', d: D(6), w: 'Ours' }, { n: 'New Year’s Eve', d: D(12), w: 'The Parks' }] }));

  return list;
}
