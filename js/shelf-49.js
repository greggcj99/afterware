// Shelf, part forty-nine: family and friends (holidays, school, growing up and family numbers).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M, DATE } from './kit.js';

export function shelf49(doc) {
  const { list, L, G, C, P, K } = kit(doc, 'people');
  const dd = `const day = (id) => { const x = $(id).value; return x ? new Date(x + 'T00:00') : null; };`;

  K('agediff', 'Age Difference', 'users', Z.b, '3 years, 4 months apart.', 'The exact age gap between two people.',
    '', f('a', 'First birthday', '1990-04-12', DATE) + f('b', 'Second birthday', '1993-08-20', DATE),
    M('d', 'Age gap'), dd + `
function go() { let a = day('a'), b = day('b'); if (!a || !b) return put('d', '–'); if (a > b) [a, b] = [b, a]; let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; put('d', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months'); }`);
  K('babyage', 'Baby Age', 'baby', Z.p, '14 weeks, or 3 months.', 'Your baby’s age in days, weeks and months.',
    '', f('b', 'Birthday', D(-98), DATE, true),
    R('dy', 'Days') + R('wk', 'Weeks') + M('mo', 'Months'), dd + `
function go() { const b = day('b'); if (!b) return; const ds = Math.floor((new Date() - b) / 864e5), n = new Date(); let m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth(); if (n.getDate() < b.getDate()) m--; put('dy', ds); put('wk', Math.floor(ds / 7) + ' weeks, ' + (ds % 7) + ' days'); put('mo', Math.max(0, m) + ' months'); }`);
  K('halfbirthday', 'Half Birthday', 'cake', Z.y, 'Half birthday: October 12.', 'When someone’s half birthday falls, for summer and holiday babies.',
    '', f('b', 'Birthday', '2018-04-12', DATE, true),
    M('h', 'Half birthday'), dd + `
function go() { const b = day('b'); if (!b) return; const h = new Date(2000, b.getMonth() + 6, b.getDate()); put('h', h.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })); }`);
  K('schoolgrade', 'School Grade by Birthday', 'graduation-cap', Z.i, 'Born March 2019: kindergarten in fall 2024.', 'Which US school grade a child is in, by birthday and cut-off.',
    'Cut-off dates vary by state; September 1 is common.', f('b', 'Birthday', '2019-03-14', DATE) + f('c', 'Cut-off', '9', o([['9', 'September 1'], ['10', 'October 1'], ['12', 'December 1'], ['8', 'August 1']])),
    R('k', 'Starts kindergarten') + M('g', 'Grade this school year'), dd + `
function go() { const b = day('b'); if (!b) return; const c = +$('c').value - 1; const ky = b.getFullYear() + 5 + (b.getMonth() >= c ? 1 : 0); const n = new Date(), sy = n.getMonth() >= 7 ? n.getFullYear() : n.getFullYear() - 1; const g = sy - ky; put('k', 'Fall ' + ky); put('g', g < 0 ? 'Not in school yet (' + -g + (g === -1 ? ' year' : ' years') + ' to go)' : g === 0 ? 'Kindergarten' : g > 12 ? 'Finished high school' : 'Grade ' + g); }`);
  K('yearstogether', 'Years Together', 'heart', Z.p, '7 years, 3 months, 12 days.', 'How long you’ve been together or married, and the next anniversary.',
    '', f('d', 'The date', '2018-06-16', DATE, true),
    R('days', 'Days') + R('next', 'Next anniversary') + M('t', 'Together'), dd + `
function go() { const d = day('d'); if (!d) return; const n = new Date(); let m = (n.getFullYear() - d.getFullYear()) * 12 + n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; const last = new Date(d); last.setMonth(d.getMonth() + m); const ex = Math.floor((n - last) / 864e5); put('t', Math.floor(m / 12) + ' years, ' + (m % 12) + ' months, ' + ex + ' days'); put('days', Math.floor((n - d) / 864e5).toLocaleString()); let nx = new Date(n.getFullYear(), d.getMonth(), d.getDate()); if (nx < n) nx.setFullYear(nx.getFullYear() + 1); put('next', nx.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' (' + (nx.getFullYear() - d.getFullYear()) + ')'); }`);
  K('adultheight', 'Adult Height Guess', 'ruler', Z.g, 'About 5′10″, give or take 3 inches.', 'A rough guess of a child’s adult height from the parents’ heights (mid-parental method).',
    'Just for fun; plus or minus about 4 inches.', f('m', 'Mother’s height (in)', 65) + f('fa', 'Father’s height (in)', 70) + f('s', 'Child', 'b', o([['b', 'Boy'], ['g', 'Girl']])),
    M('h', 'Adult height, roughly'), `function go() { const h = (v('m') + v('fa') + ($('s').value === 'b' ? 5 : -5)) / 2; put('h', Math.floor(h / 12) + '′' + Math.round(h % 12) + '″ (' + num(h * 2.54, 0) + ' cm)'); }`);
  K('partysize', 'Kids’ Party Size', 'party-popper', Z.o, 'Turning 6: about 7 guests.', 'How many friends to invite, using the age-plus-one rule, plus food amounts.',
    'A rule of thumb for calmer parties.', f('a', 'Age they’re turning', 6) + f('x', 'Siblings or extras', 2),
    R('pz', 'Pizza (slices 2 a kid)') + R('cu', 'Cupcakes') + M('g', 'Guests to invite'), `function go() { const g = v('a') + 1, t = g + v('x') + 1; put('g', g); put('pz', Math.ceil(t * 2 / 8) + ' pizzas'); put('cu', t + 2); }`);

  G('generations', 'Which Generation?', 'users', Z.br, 'Born 1990: Millennial.', 'The usual birth years for each generation (they vary by source).',
    'Approximate ranges.', [['Generations', [['Silent Generation', '1928 to 1945'], ['Baby Boomers', '1946 to 1964'], ['Generation X', '1965 to 1980'], ['Millennials', '1981 to 1996'], ['Generation Z', '1997 to 2012'], ['Generation Alpha', '2013 to 2024'], ['Generation Beta', '2025 onwards']]]]);
  G('studytips', 'Study Tips for Kids', 'book-open', Z.i, 'Short sessions beat cramming.', 'Study habits that actually help children and teens learn.',
    'Little and often.', [['Tips', [['Same place, same time', 'A study routine'], ['Short bursts', '25 minutes, then 5 off'], ['Test yourself', 'Flashcards beat re-reading'], ['Spread it out', 'A little each day before a test'], ['Teach it', 'Explain it to someone'], ['Phone away', 'In another room'], ['Sleep', 'Memory sets in overnight']]]]);
  G('financialaid', 'Financial Aid Basics', 'graduation-cap', Z.g, 'Fill in the FAFSA every year.', 'How US college financial aid works.',
    'Apply even if you think you won’t qualify.', [['Kinds', [['Grants', 'Free money based on need'], ['Scholarships', 'Free money for merit, talent or background'], ['Work-study', 'Part-time campus jobs'], ['Federal loans', 'Lower rates, repayment options'], ['Private loans', 'Last resort']]],
      ['Steps', [['1', 'FAFSA opens each fall; file early'], ['2', 'Some schools also need the CSS Profile'], ['3', 'Compare award letters'], ['4', 'Appeal if circumstances changed']]]]);
  G('positivediscipline', 'Positive Discipline', 'smile', Z.te, 'Connect before you correct.', 'Calm, firm ways to guide children’s behaviour.',
    'Kind and firm at the same time.', [['Ideas', [['Connect first', 'Get down to their level'], ['Clear limits', 'Few rules, kept consistently'], ['Natural consequences', 'Forgot coat, feels cold'], ['Logical consequences', 'Related, respectful, reasonable'], ['Choices', 'Two options you’re fine with'], ['Catch them being good', 'Notice what you want more of'], ['Repair', 'Say sorry when you lose your cool too']]]]);
  G('praisekids', 'Praising Kids Well', 'star', Z.y, '“You worked so hard on that.”', 'Praise that builds effort and confidence.',
    'Praise the effort, not just the result.', [['Try', [['Effort', '“You kept trying even when it was hard.”'], ['Specific', '“I love the colours you picked for the sky.”'], ['Strategy', '“Breaking it into steps really worked.”'], ['Kindness', '“That was kind, sharing with your brother.”']]], ['Use less', [['“You’re so smart”', 'Can make kids avoid challenges'], ['“Good job” on everything', 'Loses meaning']]]]);
  G('bullied', 'If Your Child Is Bullied', 'heart', Z.r, 'Listen, write it down, talk to school.', 'Steps to take if your child is being bullied.',
    'Tell them it’s not their fault.', [['At home', [['Listen', 'Stay calm, thank them for telling you'], ['Write it down', 'Dates, what happened, who'], ['Don’t', 'Tell them to fight back or ignore it'], ['Practise', 'Simple responses and walking away']]],
      ['With school', [['Contact', 'Teacher first, then the head'], ['Ask', 'What’s the plan and how will you check in?'], ['Online bullying', 'Screenshots, block, report']]]]);
  G('pubertytalk', 'Talking About Puberty', 'message-circle', Z.v, 'Start before it starts, around 8.', 'Tips for talking with kids about puberty.',
    'Lots of small talks beat one big one.', [['Tips', [['Start early', 'Around 8 to 9'], ['Use real words', 'For body parts'], ['Books help', 'Read one together or leave it out'], ['Car talks', 'Side by side feels less awkward'], ['Cover', 'Body changes, hygiene, feelings, periods, consent'], ['Normalise', 'Everyone’s timing differs'], ['Keep the door open', '“No question is weird”']]]]);

  C('hanukkah', 'Hanukkah Prep', 'sparkles', Z.b, 'Candles: 44 for 8 nights.', 'Getting ready for the eight nights of Hanukkah.',
    'You need 44 candles for all eight nights.', [['Before', ['Menorah polished', 'Candles (44)', 'Gifts for each night', 'Dreidels and gelt']], ['Food', ['Potatoes for latkes', 'Oil', 'Applesauce and sour cream', 'Sufganiyot (doughnuts)']], ['Nights', ['Invite family for a night', 'Practise the blessings']]]);
  C('passover', 'Passover Seder', 'utensils', Z.y, 'Seder plate, matzah, Haggadahs.', 'Getting ready to host a Passover seder.',
    'Clean out chametz before it starts.', [['Before', ['Remove chametz', 'Haggadahs for everyone', 'Matzah', 'Wine and grape juice', 'Guest list']], ['Seder plate', ['Shank bone', 'Egg', 'Bitter herbs', 'Charoset', 'Karpas (parsley)', 'Salt water']], ['Extras', ['Elijah’s cup', 'Hide the afikoman', 'Prize for finding it']]]);
  C('diwali', 'Diwali Prep', 'sparkles', Z.o, 'Diyas, rangoli, sweets.', 'Getting ready for Diwali.',
    'Clean and decorate before the day.', [['Home', ['Deep clean', 'Rangoli at the door', 'Diyas and lights', 'Flowers']], ['Celebrate', ['New clothes', 'Sweets to share', 'Puja items', 'Gifts for family', 'Call relatives far away']]]);
  C('lunarnewyear', 'Lunar New Year Prep', 'gift', Z.r, 'Red envelopes, clean before, not on the day.', 'Getting ready for Lunar New Year.',
    'Clean before New Year’s Day to sweep away bad luck.', [['Before', ['Clean the house', 'Haircuts done', 'Red decorations', 'Red envelopes with new notes', 'Oranges and sweets']], ['Food', ['Dumplings', 'Fish (for abundance)', 'Noodles (long life)', 'Rice cakes']], ['Day', ['Visit family', 'New clothes', 'Don’t sweep or wash hair']]]);
  C('eid', 'Eid Preparations', 'moon', Z.g, 'Zakat al-Fitr paid before prayer.', 'Getting ready for Eid al-Fitr or Eid al-Adha.',
    'Plan the day around Eid prayer.', [['Before', ['Pay zakat al-Fitr (Eid al-Fitr)', 'New or best clothes', 'Gifts and money for children', 'Plan visits']], ['Day', ['Eid prayer', 'Sweet breakfast', 'Visit family and friends', 'Special meal', 'Call those far away']]]);
  C('easterprep', 'Easter Prep', 'sun', Z.p, 'Eggs dyed, baskets ready.', 'Getting ready for Easter with the family.',
    'Hide eggs the night before.', [['Before', ['Dye eggs', 'Baskets', 'Plastic eggs and fillers', 'Outfits', 'Plan the meal']], ['Day', ['Egg hunt', 'Church service if you go', 'Easter lunch or brunch', 'Count the eggs found!']]]);
  C('newyearseve', 'New Year’s Eve Party', 'party-popper', Z.i, 'Midnight countdown on the TV.', 'Planning a New Year’s Eve party at home.',
    'Plan transport home for guests.', [['Plan', ['Invite guests', 'Snacks that can sit out', 'Drinks and alcohol-free options', 'Midnight toast drinks']], ['Fun', ['Countdown on TV or online', 'Noisemakers and hats', 'Resolution cards', 'Games for before midnight']], ['Safety', ['Rides home arranged', 'Water and food out late']]]);
  C('julyfourth', 'Fourth of July BBQ', 'flag', Z.r, 'Burgers, flags, sparklers.', 'Planning a Fourth of July cookout.',
    'Check local fireworks rules.', [['Food', ['Burgers and hot dogs', 'Buns and toppings', 'Corn', 'Watermelon', 'Potato salad', 'Ice and drinks']], ['Fun', ['Lawn games', 'Flags and decorations', 'Sparklers (bucket of water)', 'Spot for watching fireworks']], ['Pets', ['Keep them inside during fireworks']]]);
  C('biggame', 'Big Game Party', 'trophy', Z.g, 'Wings, dips, squares board.', 'Hosting a party for the big football game.',
    'Kick-off snacks out before the game starts.', [['Food', ['Wings', 'Dips and chips', 'Sliders', 'Veggie tray', 'Desserts', 'Drinks']], ['Setup', ['Seats facing the TV', 'Check the stream works', 'Napkins and plates', 'Bin bags']], ['Fun', ['Squares board', 'Commercial bingo', 'Halftime snacks refill']]]);
  C('kwanzaa', 'Kwanzaa Prep', 'sparkles', Z.g, 'Kinara with 7 candles.', 'Getting ready for the seven days of Kwanzaa.',
    'A principle for each day.', [['Table', ['Mkeka (mat)', 'Kinara', '7 candles: 3 red, 1 black, 3 green', 'Unity cup', 'Fruit and corn']], ['Celebrate', ['Learn the seven principles', 'Handmade gifts', 'Karamu feast on Dec 31', 'Invite family']]]);
  C('senioryear', 'Senior Year Checklist', 'graduation-cap', Z.b, 'Applications, FAFSA, prom, cap and gown.', 'The big things to do in the last year of high school.',
    'Keep a calendar of deadlines.', [['Fall', ['Finish college list', 'Ask for recommendation letters', 'Write essays', 'Submit early applications', 'File the FAFSA']], ['Winter', ['Regular applications', 'Scholarship applications', 'Keep grades up']], ['Spring', ['Compare offers', 'Decide by May 1', 'Order cap and gown', 'Graduation photos', 'Thank teachers']]]);
  C('familyemergency', 'Family Emergency Plan', 'bell', Z.r, 'Meeting spot and out-of-town contact.', 'Make a plan so everyone knows what to do in an emergency.',
    'Practise it twice a year.', [['Plan', ['Meeting place near home', 'Meeting place outside the neighbourhood', 'Out-of-town contact everyone knows', 'Who picks up the kids from school', 'Plan for pets']], ['Share', ['Phone numbers on paper for each child', 'Teach kids to call 911', 'Copies of documents in a safe place', 'Sign up for local alerts']]]);
  C('homealone', 'Home Alone Ready?', 'house', Z.te, 'Knows your number by heart.', 'Is your child ready to stay home alone? Skills to check first.',
    'Start with short times. Check your state’s guidance.', [['Knows', ['Your phone number by heart', 'Address', 'How to call 911 and when', 'Not to open the door', 'What to say on the phone']], ['Can', ['Lock and unlock doors', 'Make a snack without the stove', 'Follow house rules without reminders', 'Handle a small problem calmly']], ['Set up', ['List of numbers by the door', 'Trusted neighbour', 'Check-in call time']]]);

  P('valentines', 'Valentine’s Ideas', 'heart', Z.r, 'Cook their favourite meal.', 'Ideas for Valentine’s Day, big or small.',
    'Thoughtful beats expensive.', 'Pick one', ['Cook their favourite meal', 'Write a love letter', 'Recreate your first date', 'Breakfast in bed', 'Stargazing picnic', 'Book a class together', 'A playlist of “your” songs', 'Jar of reasons you love them', 'Movie night with their pick', 'Weekend away'], 'Add an idea');
  P('mothersday', 'Mother’s Day Ideas', 'heart', Z.p, 'Brunch and a handmade card.', 'Ways to celebrate Mum on Mother’s Day.',
    'Give her a break and some love.', 'Pick one', ['Brunch she doesn’t cook', 'Handmade card from the kids', 'A day off from chores', 'Garden centre trip', 'Photo book', 'Spa treatment', 'Family walk', 'Letter from each kid', 'Her favourite flowers', 'Plan a whole day around her'], 'Add an idea');
  P('fathersday', 'Father’s Day Ideas', 'heart', Z.b, 'Breakfast and a round of mini golf.', 'Ways to celebrate Dad on Father’s Day.',
    'Time together is the gift.', 'Pick one', ['Big breakfast', 'Mini golf or bowling', 'Barbecue', 'Handmade card', 'Fishing trip', 'His favourite film', 'Car wash done by the kids', 'Hike', 'Game day together', 'Letter from each kid'], 'Add an idea');
  P('partythemes', 'Kids’ Party Themes', 'party-popper', Z.o, 'Dinosaur dig party.', 'Birthday party theme ideas for kids.',
    'Let the birthday kid choose.', 'Pick a theme', ['Dinosaur dig', 'Space', 'Under the sea', 'Superheroes', 'Art party', 'Pirates', 'Camping', 'Science lab', 'Pyjama party', 'Sports day'], 'Add a theme');
  P('dayout', 'Family Day Out Ideas', 'map', Z.te, 'Pick-your-own farm.', 'Ideas for a family day out.',
    'Something everyone will enjoy.', 'Pick one', ['Pick-your-own farm', 'Zoo or aquarium', 'Beach or lake', 'Science museum', 'Hike to a waterfall', 'Bike trail', 'Train ride', 'Children’s museum', 'Picnic and playground', 'Mini golf'], 'Add an idea');

  L('schoolprojects', 'School Projects', 'pencil', Z.y, 'Volcano due Thursday.', 'School projects, what’s needed and when they’re due.',
    [['n', 'Project'], ['w', 'Who'], ['d', 'Due', 'date'], ['s', 'Supplies needed']], { sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Handed in', note: 'Handed in' }, seed: [{ n: 'Volcano model', w: 'Leo', d: D(5), s: 'Baking soda, clay' }] });
  L('tests', 'Tests and Quizzes', 'file-text', Z.i, 'Maths test Friday.', 'Upcoming tests, and the scores when they come back.',
    [['n', 'Test'], ['w', 'Who'], ['d', 'Date', 'date'], ['s', 'Score']], { sort: { k: 'd' }, dueIn: 'd', seed: [{ n: 'Maths, fractions', w: 'Maya', d: D(3), s: '' }] });
  L('recipestolearn', 'Recipes to Learn', 'utensils', Z.br, 'Grandma’s pierogi.', 'Family recipes to learn from relatives before they’re lost.',
    [['n', 'Recipe'], ['w', 'From']], { toggle: { k: 'done', on: 'Learned', note: 'Learned' }, count: '# recipes', seed: [{ n: 'Pierogi', w: 'Grandma' }, { n: 'Sunday gravy', w: 'Uncle Tony' }] });
  L('familytrips', 'Family Trips', 'map', Z.b, '12 trips, favourite: Maine 2024.', 'Trips you’ve taken as a family, with the best memory from each.',
    [['n', 'Where'], ['d', 'When', 'date'], ['m', 'Best memory'], ['r', 'Rating', 'stars']], { sort: { k: 'd', desc: true }, right: 'r', count: '# trips', seed: [{ n: 'Maine coast', d: D(-500), m: 'Lobster rolls on the dock', r: 5 }] });

  return list;
}
