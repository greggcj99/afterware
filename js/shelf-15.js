// Shelf, part fifteen: family and friends.
import { records, checklist, numlog, ref, picker, big } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf15(doc) {
  const { list, A } = shelfOf(doc);

  A('babysitter', 'people', 'Babysitter Notes', 'baby', '#c2417a', 'Bedtime 7:30, no screens after 7.',
    'Everything the sitter needs to know: bedtimes, food, rules, where things are and who to call.',
    'babysitter notes sitter info bedtime rules emergency numbers kids instructions',
    records({ key: 'babysitter', title: 'Babysitter Notes', sub: 'Show this to the sitter.', fields: [['n', 'Topic, e.g. Bedtime'], ['v', 'Details']], count: '# notes', empty: 'Add a note for the sitter.',
      seed: [{ n: 'Bedtime', v: 'Ava 7:30, Leo 8:00. One book each.' }, { n: 'Food', v: 'No peanuts (Ava). Mac and cheese in the fridge.' }, { n: 'Screens', v: 'One show after dinner, then off.' }, { n: 'If anything happens', v: 'Call us first: 555-0142. Then Grandma: 555-0177.' }] }));

  A('playdates', 'people', 'Playdates', 'users', '#ea7a24', 'Mia’s mum, and their address.',
    'Your kids’ friends, their parents’ names and numbers, and notes like allergies, so playdates are easy to set up.',
    'playdates kids friends parents phone numbers contacts allergies school friends',
    records({ key: 'playdates', title: 'Playdates', fields: [['n', 'Friend'], ['pa', 'Parent'], ['p', 'Phone', 'tel'], ['note', 'Note']], sort: { k: 'n' }, count: '# friends', empty: 'Add a friend.',
      seed: [{ n: 'Mia', pa: 'Sarah', p: '555-0119', note: 'Dairy allergy' }, { n: 'Jayden', pa: 'Marcus', p: '555-0164', note: 'Lives on Elm St' }] }));

  A('kidquotes', 'people', 'Funny Things Kids Say', 'message-circle', '#ca8a04', '“Is the moon on?”',
    'Write down the funny and sweet things your kids say, with the date and their age, before you forget.',
    'funny things kids say quotes memories journal children sayings',
    records({ key: 'kidquotes', title: 'Funny Things Kids Say', fields: [['n', 'What they said'], ['w', 'Who, and age'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, count: '# sayings saved', empty: 'Write down something they said.',
      seed: [{ n: '“Is the moon on yet?”', w: 'Leo, 3', d: D(-14) }, { n: '“I’m not crying, my eyes are just leaking.”', w: 'Ava, 6', d: D(-40) }] }));

  A('toothfairy', 'people', 'Tooth Fairy Log', 'sparkles', '#6550e8', 'Tooth number 6, $2.',
    'Each lost tooth, when it came out and what the tooth fairy left, so the rate stays consistent.',
    'tooth fairy lost teeth baby teeth log kids money record',
    records({ key: 'toothfairy', title: 'Tooth Fairy Log', fields: [['n', 'Which tooth'], ['w', 'Who'], ['d', 'Date', 'date'], ['a', 'Left', 'money']], sort: { k: 'd', desc: true }, right: 'a', count: '# teeth', empty: 'Log a lost tooth.',
      seed: [{ n: 'Bottom front', w: 'Ava', d: D(-60), a: 2 }, { n: 'Bottom front, other', w: 'Ava', d: D(-20), a: 2 }] }));

  A('heightchart', 'people', 'Height Chart', 'ruler', '#3f7d3a', 'Up 2 inches since summer.',
    'Log your kids’ heights over time, like marks on the door frame, but they move house with you.',
    'height chart kids growth measure tall door frame children log',
    records({ key: 'heightchart', title: 'Height Chart', fields: [['h', 'Height, e.g. 3 ft 10 in'], ['w', 'Who'], ['d', 'Date', 'date']], group: 'w', sort: { k: 'd', desc: true }, count: '# measurements', empty: 'Add a measurement.',
      seed: [{ h: '3 ft 10 in', w: 'Ava', d: D(-5) }, { h: '3 ft 8 in', w: 'Ava', d: D(-180) }, { h: '3 ft 2 in', w: 'Leo', d: D(-5) }] }));

  A('sleepover', 'people', 'Sleepover Bag', 'moon', '#4338ca', 'Toothbrush, PJs, teddy.',
    'What to pack for a sleepover at a friend’s or grandparents’.',
    'sleepover packing list kids overnight pajamas toothbrush bag',
    checklist({ key: 'sleepover', title: 'Sleepover Bag', sub: 'Kids can check it themselves.', sections: [
      ['Night', ['Pajamas', 'Toothbrush and toothpaste', 'Pillow or teddy', 'Sleeping bag']],
      ['Morning', ['Clothes for tomorrow', 'Underwear and socks', 'Hairbrush']],
      ['Extras', ['Medicines, with a note', 'A game or book', 'Phone number for home']]] }));

  A('newborn', 'people', 'Newborn Essentials', 'baby', '#0e7490', 'What you need before baby comes.',
    'The essentials to have ready before a new baby arrives, without the extras you won’t use.',
    'newborn essentials baby registry checklist nursery diapers onesies crib car seat',
    checklist({ key: 'newborn', title: 'Newborn Essentials', sub: 'The basics. Everything else can wait.', sections: [
      ['Sleep', ['Crib or bassinet', 'Firm mattress and fitted sheets', 'Sleep sacks or swaddles']],
      ['Feeding', ['Bottles, if using', 'Burp cloths', 'Nursing pillow']],
      ['Diapering', ['Diapers, newborn and size 1', 'Wipes', 'Diaper cream', 'Changing pad']],
      ['Clothes and out', ['6–8 onesies', 'Sleepers', 'Hats and socks', 'Car seat', 'Stroller or carrier']]] }));

  A('diaperbag', 'people', 'Diaper Bag', 'briefcase', '#ea7a24', 'Wipes, spare outfit, snacks.',
    'What to keep in the diaper bag so you’re never caught short. Check it before you head out.',
    'diaper bag checklist baby toddler going out pack wipes change outfit',
    checklist({ key: 'diaperbag', title: 'Diaper Bag', sub: 'Restock when you get home.', sections: [
      ['Changing', ['Diapers (one per 2 hours out)', 'Wipes', 'Changing mat', 'Cream', 'Bags for dirty diapers']],
      ['Feeding', ['Bottle or formula', 'Snacks', 'Water', 'Bib']],
      ['Just in case', ['Spare outfit', 'Spare shirt for you', 'Hand sanitizer', 'Small toy', 'Pacifier']]] }));

  A('pumping', 'people', 'Pumping Log', 'droplet', '#c2417a', '4 oz at 6 am.',
    'Log pumping sessions: time, amount and side, with your daily average.',
    'pumping log breast milk ounces breastfeeding sessions amount tracker',
    numlog({ key: 'pumping', title: 'Pumping Log', placeholder: 'Ounces', unit: 'oz', days: 1, latest: 'Last session', note: 'Side or note', seed: [[0.4, 4, 'Both'], [0.25, 3.5, 'Both'], [0.1, 3, 'Left']] }));

  A('napschedule', 'people', 'Baby Sleep Guide', 'bed', '#4338ca', 'How long can a 6-month-old stay awake?',
    'Typical awake times and total sleep by age, as a starting point. Every child is different.',
    'baby sleep guide wake windows nap schedule toddler how much sleep by age',
    ref({ title: 'Baby Sleep Guide', sub: 'Typical ranges. Every child is different.', note: 'Total sleep figures follow American Academy of Sleep Medicine guidance. Ask your pediatrician if you’re worried.', sections: [
      ['Awake time between naps', [['0–3 months', '45–90 minutes'], ['4–6 months', '1½–2½ hours, about 3 naps'], ['7–9 months', '2–3 hours, 2 naps'], ['10–14 months', '3–4 hours, 1–2 naps'], ['15 months–3 years', '5–6 hours, 1 nap']]],
      ['Total sleep in 24 hours', [['4–12 months', '12–16 hours'], ['1–2 years', '11–14 hours'], ['3–5 years', '10–13 hours'], ['6–12 years', '9–12 hours'], ['13–18 years', '8–10 hours']]]] }));

  A('choresbyage', 'people', 'Chores by Age', 'list-checks', '#3f7d3a', 'What a 7-year-old can do.',
    'Ideas for age-appropriate chores, from toddlers to teens.',
    'chores by age kids age appropriate jobs responsibilities toddlers teens',
    ref({ title: 'Chores by Age', sub: 'Ideas, not rules.', sections: [
      ['Ages 2–4', [['Tidy up', 'Toys into a basket'], ['Help', 'Put clothes in the hamper, feed the pet with help']]],
      ['Ages 5–7', [['Room', 'Make the bed, tidy the room'], ['Kitchen', 'Set the table, clear their plate'], ['Laundry', 'Match socks, put clothes away']]],
      ['Ages 8–11', [['Kitchen', 'Load the dishwasher, simple snacks'], ['House', 'Vacuum, take out the trash'], ['Outside', 'Water plants, rake leaves']]],
      ['Ages 12+', [['Laundry', 'Do their own'], ['Kitchen', 'Cook a simple meal'], ['House', 'Clean the bathroom, mow the lawn']]]] }));

  A('kidsparty', 'people', 'Kids’ Birthday Party', 'cake', '#d93f4c', 'Cake, games, party bags.',
    'Everything for a child’s birthday party, from invitations to party bags.',
    'kids birthday party checklist planning cake games invitations party bags',
    checklist({ key: 'kidsparty', title: 'Kids’ Birthday Party', sub: 'Start three weeks out.', sections: [
      ['Weeks before', ['Pick a date and place', 'Guest list', 'Send invitations', 'Ask about allergies']],
      ['Week before', ['Order or bake the cake', 'Plan 2–3 games', 'Buy party bag fillers', 'Plates, cups, napkins']],
      ['On the day', ['Candles and lighter', 'Decorations up', 'Camera charged', 'Snacks and drinks', 'Party bags by the door']]] }));

  A('thankyous', 'people', 'Thank-You Notes', 'mail', '#7c5a3a', 'Three still to write.',
    'Who gave you what, and whether you’ve sent a thank-you yet.',
    'thank you notes cards gifts list sent birthday wedding baby shower',
    records({ key: 'thankyous', title: 'Thank-You Notes', fields: [['n', 'Who'], ['g', 'For what']], toggle: { k: 'sent', on: 'Sent', note: 'Sent' }, count: '# notes, % sent', empty: 'Add someone to thank.',
      seed: [{ n: 'Aunt Jo', g: 'Sweater' }, { n: 'The Parks', g: 'Dinner' }, { n: 'Grandpa', g: 'Birthday check', sent: 1 }] }));

  A('familytree', 'people', 'Family Tree', 'sprout', '#3f7d3a', 'Great-grandma Rose, born 1921.',
    'Note down family members, how they’re related, and dates and places, so the stories don’t get lost.',
    'family tree genealogy relatives ancestors history grandparents born',
    records({ key: 'familytree', title: 'Family Tree', fields: [['n', 'Name'], ['r', 'Relation, e.g. Great-grandmother'], ['b', 'Born, e.g. 1921, Ohio'], ['note', 'Story or note']], group: 'r', count: '# people', empty: 'Add a family member.',
      seed: [{ n: 'Rose Miller', r: 'Great-grandmother', b: '1921, Dayton, Ohio', note: 'Ran the bakery' }, { n: 'Frank Miller', r: 'Great-grandfather', b: '1918', note: 'Navy in WWII' }] }));

  A('anniversaries', 'people', 'Anniversaries', 'heart', '#c2417a', 'Mum and Dad: 40 years in June.',
    'Wedding and other anniversaries, with how many years each one will be.',
    'anniversaries wedding anniversary dates years reminder family friends',
    {
      css: `.add{flex-wrap:wrap}.add input{flex:1 1 40%;min-width:0}`,
      body: `<h1>Anniversaries</h1><div class="mute">Soonest first.</div><div class="list" id="list"></div><form class="add" id="f"><input id="n" placeholder="Who, e.g. Mum and Dad"><input id="d" type="date" aria-label="Date"><button class="primary">Add</button></form>`,
      js: `let s = load('anniversaries', [{ n: 'Mum and Dad', d: '1986-06-14' }, { n: 'Us', d: '2015-09-05' }, { n: 'Sam and Priya', d: '2021-03-20' }]);
const next = (d) => { const t = toDate(dayKey()), x = toDate(d); let n = new Date(t.getFullYear(), x.getMonth(), x.getDate()); if (n < t) n = new Date(t.getFullYear() + 1, x.getMonth(), x.getDate()); return n; };
function render() { s.sort((a, b) => next(a.d) - next(b.d));
  $('list').innerHTML = s.map((x, i) => { const nx = next(x.d), y = nx.getFullYear() - toDate(x.d).getFullYear(), dn = daysBetween(new Date(), nx);
    return '<div class="card item"><div class="t"><b>' + esc(x.n) + '</b><small>' + y + (y === 1 ? ' year' : ' years') + ' on ' + short(nx) + ' · ' + (dn === 0 ? 'today!' : 'in ' + dd(dn)) + '</small></div><button class="x" data-x="' + i + '" aria-label="Remove">✕</button></div>'; }).join('') || '<p class="empty">Add an anniversary.</p>'; }
$('list').onclick = (e) => { const x = e.target.dataset.x; if (x) { s.splice(x, 1); keep('anniversaries', s); render(); } };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(), d = $('d').value; if (!n || !d) return; s.push({ n, d }); $('n').value = $('d').value = ''; keep('anniversaries', s); render(); };
render();`,
    });

  A('giftsgiven', 'people', 'Gifts Given', 'gift', '#ea7a24', 'So you don’t give the same scarf twice.',
    'What you gave each person and when, so gifts don’t repeat and you remember what landed well.',
    'gifts given history log presents birthday christmas repeat record',
    records({ key: 'giftsgiven', title: 'Gifts Given', fields: [['n', 'Gift'], ['w', 'Who'], ['o', 'Occasion, e.g. Birthday 2026'], ['r', 'How it went', 'stars']], group: 'w', count: '# gifts', empty: 'Add a gift you gave.',
      seed: [{ n: 'Cookbook', w: 'Mum', o: 'Christmas', r: 5 }, { n: 'Scarf', w: 'Mum', o: 'Birthday', r: 3 }, { n: 'Board game', w: 'Sam', o: 'Birthday', r: 4 }] }));

  A('keepintouch', 'people', 'Keep in Touch', 'phone', '#0f8a7e', 'Time to call Grandma.',
    'The people you want to stay close to and when you’re due to call or catch up. Overdue ones show in red.',
    'keep in touch friends family call reach out catch up relationships reminder',
    records({ key: 'keepintouch', title: 'Keep in Touch', sub: 'Soonest first.', fields: [['n', 'Who'], ['d', 'Catch up by', 'date'], ['note', 'Note, e.g. Ask about the new job']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Talked', note: 'Caught up' }, count: '# people', empty: 'Add someone to stay in touch with.',
      seed: [{ n: 'Grandma', d: D(-2), note: 'Sunday call' }, { n: 'Jess from college', d: D(10), note: 'Ask about the new job' }, { n: 'Uncle Mike', d: D(25), note: '' }] }));

  A('coupleqs', 'people', 'Questions for Two', 'message-circle', '#c2417a', 'Get to know each other better.',
    'Thoughtful questions for couples, for date night or a long drive. Tap for one.',
    'couple questions relationship conversation date night deep questions partner',
    picker({ key: 'coupleqs', title: 'Questions for Two', sub: 'Take turns answering.', button: 'Ask us something', kicker: 'Tap for a question', result: 'Both answer', items: ['What’s a small thing I do that you love?', 'Where would you most like to travel together?', 'What was your first impression of me?', 'What’s something you want to learn this year?', 'What does a perfect weekend look like to you?', 'What’s a favourite memory of us?', 'What’s something you’re proud of lately?', 'What would you like us to do more of?'] }));

  A('familymeeting', 'people', 'Family Meeting', 'users', '#2f6fe4', 'Things to talk about on Sunday.',
    'Add topics during the week, then go through them at the family meeting. Tick each as it’s settled.',
    'family meeting agenda topics weekly discuss kids plans house',
    records({ key: 'familymeeting', title: 'Family Meeting', sub: 'Add topics during the week.', fields: [['n', 'Topic'], ['w', 'Raised by']], toggle: { k: 'done', on: 'Talked about', note: 'Done' }, count: '# topics, % done', empty: 'Add a topic.',
      seed: [{ n: 'Summer holiday plans', w: 'Mum' }, { n: 'Who feeds the cat', w: 'Ava' }, { n: 'Screen time on weekends', w: 'Dad' }] }));

  A('houserules', 'people', 'House Rules', 'house', '#7c5a3a', 'Shoes off at the door.',
    'The family’s house rules in one place, agreed together, for kids, guests and sitters.',
    'house rules family rules kids agreement screens bedtime chores manners',
    records({ key: 'houserules', title: 'House Rules', fields: [['n', 'Rule'], ['k', 'About, e.g. Screens']], group: 'k', count: '# rules', empty: 'Add a rule.',
      seed: [{ n: 'Shoes off at the door', k: 'Home' }, { n: 'Homework before screens', k: 'Screens' }, { n: 'Phones in the kitchen at bedtime', k: 'Screens' }, { n: 'Clear your own plate', k: 'Meals' }] }));

  A('summerbucket', 'people', 'Summer Bucket List', 'sun', '#ca8a04', 'Ice cream, beach, fireflies.',
    'Things to do with the family this summer. Check them off as you go.',
    'summer bucket list family kids activities things to do holidays fun',
    checklist({ key: 'summerbucket', title: 'Summer Bucket List', sub: 'Make it a summer to remember.', sections: [
      ['Outside', ['Catch fireflies', 'Picnic in the park', 'Go to the beach or lake', 'Camp in the backyard', 'Pick berries']],
      ['Treats', ['Make ice pops', 'Visit an ice cream shop', 'Have a lemonade stand']],
      ['Days out', ['Visit a museum', 'Outdoor movie night', 'Go to a fair', 'Library summer reading']]] }));

  A('summercamp', 'people', 'Summer Camp Packing', 'tent', '#3f7d3a', 'Label everything.',
    'What to pack for sleepaway camp. Label every item with your child’s name.',
    'summer camp packing list sleepaway kids checklist label clothes',
    checklist({ key: 'summercamp', title: 'Summer Camp Packing', sub: 'Label every item.', sections: [
      ['Clothes', ['T-shirts, one a day', 'Shorts', 'Warm sweatshirt', 'Rain jacket', 'Swimsuits (2)', 'Pajamas', 'Underwear and socks']],
      ['Bedding', ['Sleeping bag or sheets', 'Pillow', 'Towels']],
      ['Other', ['Sunscreen', 'Bug spray', 'Flashlight', 'Water bottle', 'Toiletries', 'Stamped envelopes for letters home']]] }));

  A('schooldates', 'people', 'School Dates', 'graduation-cap', '#4338ca', 'No school next Friday.',
    'The school calendar dates that matter: days off, early pickups, concerts and conferences.',
    'school dates calendar days off holidays early release conferences events term',
    records({ key: 'schooldates', title: 'School Dates', fields: [['n', 'What'], ['d', 'Date', 'date'], ['note', 'Note']], sort: { k: 'd' }, pastFade: 'd', count: '# dates', empty: 'Add a school date.',
      seed: [{ n: 'No school, teacher training', d: D(7), note: '' }, { n: 'Winter concert', d: D(3), note: '6 pm, gym' }, { n: 'Parent-teacher conferences', d: D(30), note: 'Book a slot' }] }));

  A('petsitter', 'people', 'Pet Sitter Notes', 'paw-print', '#7c5a3a', 'Half a cup, twice a day.',
    'Everything the pet sitter needs: feeding, walks, quirks, the vet’s number.',
    'pet sitter notes dog cat feeding walks vet instructions care while away',
    records({ key: 'petsitter', title: 'Pet Sitter Notes', sub: 'Show this to the sitter.', fields: [['n', 'Topic'], ['v', 'Details']], count: '# notes', empty: 'Add a note.',
      seed: [{ n: 'Food', v: '½ cup dry food at 7 am and 6 pm' }, { n: 'Walks', v: 'Three a day. Pulls toward squirrels.' }, { n: 'Vet', v: 'Main St Vets, 555-0190' }, { n: 'Quirks', v: 'Hides under the bed during storms' }] }));

  A('petweight', 'people', 'Pet Weight', 'scale', '#0e7490', 'Biscuit: 24.6 lb.',
    'Log your pet’s weight over time to keep an eye on their health between vet visits.',
    'pet weight dog cat log vet health diet track',
    numlog({ key: 'petweight', title: 'Pet Weight', placeholder: 'Weight', unit: 'lb', latest: 'Latest', days: 90, note: 'Which pet', seed: [[90, 25.4, 'Biscuit'], [60, 25.1, 'Biscuit'], [30, 24.8, 'Biscuit'], [1, 24.6, 'Biscuit']] }));

  A('dogwalks', 'people', 'Dog Walks', 'dog', '#ea7a24', 'Walked at 7 and 12. Next one due.',
    'Log dog walks so everyone in the house knows when the dog last went out.',
    'dog walks log walked last time who walked the dog family pet',
    records({ key: 'dogwalks', title: 'Dog Walks', fields: [['t', 'Time', 'time'], ['d', 'Date', 'date'], ['w', 'Who walked'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, count: '# walks logged', empty: 'Log a walk.',
      seed: [{ t: '12:15', d: D(0), w: 'Sam', m: 20 }, { t: '07:00', d: D(0), w: 'Jo', m: 30 }] }));

  A('puppytraining', 'people', 'Puppy Training', 'paw-print', '#ca8a04', 'Sit: done. Stay: working on it.',
    'The basic skills to teach a new puppy, step by step.',
    'puppy training dog commands sit stay come leash house training basics',
    checklist({ key: 'puppytraining', title: 'Puppy Training', sub: 'Short sessions, lots of treats.', sections: [
      ['House', ['Toilet outside after meals and naps', 'Crate as a calm place', 'Chew toys, not shoes']],
      ['Commands', ['Name', 'Sit', 'Down', 'Stay', 'Come', 'Leave it', 'Drop it']],
      ['Out and about', ['Walk on a loose leash', 'Meet calm dogs', 'Meet new people', 'Car rides']]] }));

  A('newpet', 'people', 'New Pet Checklist', 'cat', '#c2417a', 'Before you bring them home.',
    'What to get and do before and after bringing a new cat or dog home.',
    'new pet checklist adopt puppy kitten supplies vet before bringing home',
    checklist({ key: 'newpet', title: 'New Pet Checklist', sub: 'For a cat or dog.', sections: [
      ['Before', ['Food and bowls', 'Bed or crate', 'Collar and ID tag', 'Leash or litter box', 'Toys', 'Pet-proof the house']],
      ['First week', ['Book a vet visit', 'Microchip registered', 'Vaccines up to date', 'Pick one food and stick to it']],
      ['Admin', ['Pet license, if needed', 'Consider pet insurance', 'Find a sitter for trips']]] }));

  A('caregiver', 'people', 'Caregiver Log', 'heart-pulse', '#4338ca', 'Dad had a good day.',
    'Notes when caring for a parent or relative: how they were, meals, meds and anything to tell the family or doctor.',
    'caregiver log elderly parent care notes family updates health aging',
    records({ key: 'caregiver', title: 'Caregiver Log', fields: [['d', 'Date', 'date'], ['n', 'How they were'], ['w', 'Who visited'], ['note', 'To tell the family or doctor']], sort: { k: 'd', desc: true }, count: '# visits logged', empty: 'Log a visit.',
      seed: [{ d: D(-1), n: 'Good day, ate well', w: 'Sam', note: '' }, { d: D(-3), n: 'Tired, knee sore', w: 'Jo', note: 'Mention knee at next appointment' }] }));

  A('kidspacking', 'people', 'Kids’ Packing List', 'package', '#2f6fe4', 'Their own list, their own bag.',
    'A packing list for kids to do themselves before a trip.',
    'kids packing list travel trip children checklist suitcase',
    checklist({ key: 'kidspacking', title: 'Kids’ Packing List', sub: 'Pack it yourself, then show a grown-up.', sections: [
      ['Clothes', ['T-shirts', 'Trousers or shorts', 'Pajamas', 'Underwear', 'Socks', 'Jumper', 'Swimsuit']],
      ['Wash bag', ['Toothbrush', 'Hairbrush']],
      ['Fun', ['Favourite toy', 'Books', 'Headphones', 'Something to draw with']]] }));

  A('whoseturn', 'people', 'Whose Turn?', 'repeat', '#ea7a24', 'It’s Leo’s turn to pick the movie.',
    'Settle arguments: keeps track of whose turn it is for the front seat, the movie or the dishes.',
    'whose turn kids fair taking turns front seat pick movie dishes rotation',
    {
      css: `.tn{display:flex;align-items:center;gap:12px;padding:14px 16px;margin-top:10px}.tn .t{flex:1}.tn b{display:block;font:600 22px var(--serif)}.tn small{color:var(--mute)}`,
      body: `<h1>Whose Turn?</h1><div class="mute" id="k"></div><div id="list"></div><form class="add" id="f"><input id="n" placeholder="Add a turn, e.g. Front seat"><button class="primary">Add</button></form><form class="add" id="p"><input id="pp" placeholder="Names, comma separated"><button>Save</button></form>`,
      js: `let s = load('whoseturn', { people: ['Ava', 'Leo'], turns: [{ n: 'Front seat', i: 0 }, { n: 'Pick the movie', i: 1 }, { n: 'Feed the cat', i: 0 }] });
function render() { const P = s.people; $('k').textContent = 'Taking turns: ' + P.join(', '); $('pp').value = P.join(', ');
  $('list').innerHTML = s.turns.map((t, j) => '<div class="card tn"><div class="t"><small>' + esc(t.n) + '</small><b>' + esc(P[t.i % P.length] || '–') + '</b></div><button class="primary" data-d="' + j + '">Done, next</button><button class="x" data-x="' + j + '" aria-label="Remove">✕</button></div>').join(''); }
$('list').onclick = (e) => { const d = e.target.dataset; if (d.d) s.turns[d.d].i = (s.turns[d.d].i + 1) % Math.max(1, s.people.length); if (d.x) s.turns.splice(d.x, 1); keep('whoseturn', s); render(); };
$('f').onsubmit = (e) => { e.preventDefault(); const n = $('n').value.trim(); if (!n) return; s.turns.push({ n, i: 0 }); $('n').value = ''; keep('whoseturn', s); render(); };
$('p').onsubmit = (e) => { e.preventDefault(); const p = $('pp').value.split(',').map((x) => x.trim()).filter(Boolean); if (!p.length) return; s.people = p; keep('whoseturn', s); render(); };
render();`,
    });

  A('handmedowns', 'people', 'Hand-Me-Downs', 'shirt', '#0f8a7e', 'Size 6 boxes in the attic.',
    'Outgrown clothes you’re saving for a younger child or to pass on: what size, where it’s stored, who it’s for.',
    'hand me downs outgrown kids clothes sizes storage boxes siblings pass on',
    records({ key: 'handmedowns', title: 'Hand-Me-Downs', fields: [['n', 'What, e.g. Winter coats'], ['s', 'Size'], ['w', 'Where it’s stored'], ['f', 'For']], group: 's', count: '# boxes and bags', empty: 'Add some clothes.',
      seed: [{ n: 'Winter coats and boots', s: '5-6', w: 'Attic, blue bin', f: 'Leo' }, { n: 'Summer clothes', s: '5-6', w: 'Attic, blue bin', f: 'Leo' }, { n: 'Baby clothes', s: '0-12 months', w: 'Garage', f: 'Cousin Maya' }] }));

  A('babyshower', 'people', 'Baby Shower Gifts', 'gift', '#c2417a', 'Who gave the stroller.',
    'Keep track of baby shower or wedding gifts as they’re opened, and tick off thank-you cards.',
    'baby shower gifts list who gave what thank you cards wedding presents opened',
    records({ key: 'babyshower', title: 'Baby Shower Gifts', fields: [['n', 'Gift'], ['w', 'From']], toggle: { k: 'ty', on: 'Thanked', note: 'Thank-you sent' }, count: '# gifts, % thanked', empty: 'Add a gift as it’s opened.',
      seed: [{ n: 'Stroller', w: 'Grandma and Grandpa' }, { n: 'Onesies', w: 'Aunt Jo' }, { n: 'Books', w: 'Priya', ty: 1 }] }));

  A('carseat', 'people', 'Car Seat Guide', 'car', '#d93f4c', 'Rear-facing as long as you can.',
    'The usual stages for child car seats, following American Academy of Pediatrics guidance. Always go by your seat’s limits.',
    'car seat guide stages rear facing forward booster seat belt kids safety age',
    ref({ title: 'Car Seat Guide', sub: 'Move up only when they outgrow the seat’s limits.', note: 'Based on AAP guidance. Check your seat’s manual and your state’s law.', sections: [
      ['Stages', [['Rear-facing seat', 'From birth, as long as possible, until they reach the seat’s height or weight limit'], ['Forward-facing with harness', 'After outgrowing rear-facing, until the harness limits'], ['Booster seat', 'Until the seat belt fits, usually at about 4 ft 9 in, ages 8–12'], ['Seat belt', 'Lap belt on the thighs, shoulder belt across the chest']]],
      ['Always', [['Back seat', 'Under 13 rides in the back'], ['Fit', 'Harness snug: you can’t pinch extra strap'], ['Chest clip', 'At armpit level'], ['Check', 'Many fire stations offer free seat checks']]]] }));

  A('pottytraining', 'people', 'Potty Training', 'star', '#ca8a04', '5 dry tries today!',
    'Log potty tries and successes through the day, with a star for each one that works.',
    'potty training toddler toilet chart stars log accidents success',
    records({ key: 'pottytraining', title: 'Potty Training', fields: [['t', 'Time', 'time'], ['d', 'Date', 'date'], ['note', 'Note']], sort: { k: 'd', desc: true }, toggle: { k: 'yes', on: 'Success', note: 'Success!' }, count: '# tries, % successes', empty: 'Log a try.',
      seed: [{ t: '07:30', d: D(0), note: 'After waking', yes: 1 }, { t: '10:00', d: D(0), note: '', yes: 1 }, { t: '13:15', d: D(0), note: 'Accident before', yes: 0 }] }));

  A('movienight', 'people', 'Family Movie Night', 'film', '#4338ca', 'Something everyone will watch.',
    'Your family’s list of movies to watch together. Tap for tonight’s pick.',
    'family movie night picker kids films watch together random pick',
    picker({ key: 'movienight', title: 'Family Movie Night', sub: 'Your list of family movies.', button: 'Pick tonight’s movie', placeholder: 'Add a movie', items: ['Paddington 2', 'The Incredibles', 'Toy Story', 'My Neighbour Totoro', 'Finding Nemo', 'Coco', 'The Princess Bride', 'Moana'] }));

  return list;
}
