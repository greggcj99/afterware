// Shelf, part twenty-five: family and friends (kids and school).
import { records, checklist, ref, picker } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf25(doc) {
  const { list, A } = shelfOf(doc);

  A('babyteeth', 'people', 'Baby Teeth', 'smile', '#c2417a', 'Bottom front teeth first, around 6 months.',
    'When baby teeth usually come in, and when they fall out.',
    'baby teeth chart teething when come in fall out age order',
    ref({ title: 'Baby Teeth', sub: 'Comes in · falls out. Every child is different.', sections: [
      ['Teeth', [['Bottom front', '6–10 months · 6–7 years'], ['Top front', '8–12 months · 6–7 years'], ['Side front', '9–16 months · 7–8 years'], ['First molars', '13–19 months · 9–11 years'], ['Canines', '16–23 months · 9–12 years'], ['Second molars', '23–33 months · 10–12 years']]]] }));

  A('kidsizes', 'people', 'Kids’ Sizes', 'shirt', '#6550e8', 'Maya: shoe 13, shirt 6.',
    'Each child’s current clothes and shoe sizes, for shopping and for grandparents.',
    'kids sizes clothes shoe size children shopping current grandparents',
    records({ key: 'kidsizes', title: 'Kids’ Sizes', fields: [['n', 'What, e.g. Shoes'], ['k', 'Child'], ['s', 'Size']], group: 'k', count: '# sizes', empty: 'Add a size.',
      seed: [{ n: 'Shoes', k: 'Maya', s: '13' }, { n: 'Tops', k: 'Maya', s: '6' }, { n: 'Shoes', k: 'Leo', s: '9 toddler' }, { n: 'Tops', k: 'Leo', s: '3T' }] }));

  A('classparents', 'people', 'Class Parents', 'users', '#0e7490', 'Ava’s mum: Jen, 555-0181.',
    'Names and numbers of your kids’ friends’ parents, for playdates and pickups.',
    'class parents contacts kids friends phone numbers school playdates',
    records({ key: 'classparents', title: 'Class Parents', fields: [['n', 'Parent'], ['k', 'Child’s friend'], ['p', 'Phone', 'tel']], sort: { k: 'k' }, count: '# parents', empty: 'Add a parent.',
      seed: [{ n: 'Jen', k: 'Ava', p: '555-0181' }, { n: 'Marcus', k: 'Eli', p: '555-0127' }] }));

  A('pickup', 'people', 'Pickup Schedule', 'car', '#ea7a24', 'Tuesday: Grandma gets them.',
    'Who picks up and drops off on each day of the week.',
    'school pickup drop off schedule who days week carpool grandma',
    records({ key: 'pickup', title: 'Pickup Schedule', fields: [['d', 'Day'], ['dr', 'Drop-off'], ['pu', 'Pickup']], count: '# days', empty: 'Add a day.',
      seed: [{ d: 'Monday', dr: 'Mum', pu: 'Dad' }, { d: 'Tuesday', dr: 'Mum', pu: 'Grandma' }, { d: 'Wednesday', dr: 'Dad', pu: 'Carpool' }, { d: 'Thursday', dr: 'Dad', pu: 'Dad' }, { d: 'Friday', dr: 'Mum', pu: 'After-school club' }] }));

  A('afterschoolsnacks', 'people', 'After-School Snacks', 'apple', '#3f7d3a', 'Apple slices and peanut butter.',
    'Snack ideas for hungry kids after school. Tap for one.',
    'after school snacks kids ideas healthy quick random',
    picker({ key: 'afterschoolsnacks', title: 'After-School Snacks', sub: 'Tap for one.', button: 'Pick a snack', placeholder: 'Add a snack', items: ['Apple and peanut butter', 'Cheese and crackers', 'Yogurt', 'Popcorn', 'Hummus and carrots', 'Banana', 'Toast with honey', 'Trail mix', 'Smoothie', 'Hard-boiled egg'] }));

  A('kidsreading', 'people', 'Kids’ Reading List', 'book-open', '#2f6fe4', '7 of 12 read this summer.',
    'Books for the kids to read, ticked off as they finish.',
    'kids reading list books children summer reading checklist',
    records({ key: 'kidsreading', title: 'Kids’ Reading List', fields: [['n', 'Book'], ['k', 'Who']], group: 'k', toggle: { k: 'done', on: 'Read', note: 'Read' }, count: '# books, % read', empty: 'Add a book.',
      seed: [{ n: 'Charlotte’s Web', k: 'Maya' }, { n: 'The Wild Robot', k: 'Maya' }, { n: 'Frog and Toad', k: 'Leo' }] }));

  A('practice', 'people', 'Practice Schedule', 'trophy', '#d93f4c', 'Soccer, Thursday 5:30.',
    'Practices, lessons and games for each child, with times and places.',
    'kids practice schedule sports lessons times soccer swim dance',
    records({ key: 'practice', title: 'Practice Schedule', fields: [['n', 'Activity'], ['k', 'Who'], ['d', 'Day and time'], ['w', 'Where']], group: 'k', count: '# activities', empty: 'Add an activity.',
      seed: [{ n: 'Soccer', k: 'Maya', d: 'Thu 5:30', w: 'Park field 2' }, { n: 'Piano', k: 'Maya', d: 'Mon 4:00', w: 'Mrs Lee’s' }, { n: 'Swim', k: 'Leo', d: 'Sat 9:00', w: 'Y pool' }] }));

  A('teamsnacks', 'people', 'Team Snack Schedule', 'calendar', '#ca8a04', 'Our turn: Saturday the 14th.',
    'Which family brings snacks to each game, so nobody forgets.',
    'team snack schedule sports parents rota game day treats',
    records({ key: 'teamsnacks', title: 'Team Snack Schedule', fields: [['n', 'Family'], ['d', 'Game date', 'date']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# games', empty: 'Add a game.',
      seed: [{ n: 'Garcias', d: D(2) }, { n: 'Us', d: D(9) }, { n: 'Smiths', d: D(16) }] }));

  A('sportsbag', 'people', 'Sports Bag', 'shopping-bag', '#0f8a7e', 'Shin guards: check.',
    'What goes in the sports bag before practice or a game.',
    'sports bag checklist kids practice game gear water uniform',
    checklist({ key: 'sportsbag', title: 'Sports Bag', sub: 'Before you leave.', sections: [
      ['Gear', ['Uniform', 'Cleats or shoes', 'Shin guards', 'Ball', 'Mouth guard']],
      ['Also', ['Water bottle', 'Snack', 'Sunscreen', 'Hair tie', 'Jacket']]] }));

  A('reportcards', 'people', 'Report Cards', 'graduation-cap', '#4338ca', 'Maths up from B to A−.',
    'Grades each term, so you can see how each subject is going over the year.',
    'report cards grades school terms subjects kids progress',
    records({ key: 'reportcards', title: 'Report Cards', fields: [['n', 'Subject'], ['t', 'Term'], ['g', 'Grade']], group: 't', count: '# grades', empty: 'Add a grade.',
      seed: [{ n: 'Maths', t: 'Fall', g: 'B' }, { n: 'Reading', t: 'Fall', g: 'A' }, { n: 'Maths', t: 'Winter', g: 'A−' }] }));

  A('teachergifts', 'people', 'Teacher Gifts', 'gift', '#c2417a', 'Gift card for Ms Patel.',
    'Gifts for teachers, coaches and bus drivers at the holidays and end of year.',
    'teacher gifts end of year holiday coach bus driver thank you',
    records({ key: 'teachergifts', title: 'Teacher Gifts', fields: [['n', 'Who'], ['g', 'Gift'], ['a', 'Cost', 'money']], right: 'a', toggle: { k: 'done', on: 'Given', note: 'Given' }, total: { k: 'a', label: '# gifts, $ in all' }, empty: 'Add a gift.',
      seed: [{ n: 'Ms Patel', g: 'Coffee gift card', a: 25 }, { n: 'Coach Dan', g: 'Card from the team', a: 10 }] }));

  A('permissionslips', 'people', 'Forms and Slips', 'file-text', '#d93f4c', 'Field trip form due Friday.',
    'Permission slips, forms and money to send to school, with due dates.',
    'permission slips school forms due field trip sign return',
    records({ key: 'permissionslips', title: 'Forms and Slips', fields: [['n', 'Form'], ['d', 'Due', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Sent', note: 'Sent' }, count: '# forms', empty: 'Add a form.',
      seed: [{ n: 'Zoo field trip + $12', d: D(3) }, { n: 'Picture day order', d: D(8) }] }));

  A('firstwords', 'people', 'First Words', 'message-circle', '#ea7a24', '“Dog” at 11 months.',
    'Your baby’s first words, and when they said them.',
    'first words baby talking vocabulary new words log toddler',
    records({ key: 'firstwords', title: 'First Words', fields: [['n', 'Word'], ['d', 'Date', 'date'], ['note', 'How they said it']], sort: { k: 'd' }, count: '# words', empty: 'Add a word.',
      seed: [{ n: 'Dog', d: D(-60), note: '“Gog”' }, { n: 'More', d: D(-40), note: '' }, { n: 'Uh-oh', d: D(-12), note: '' }] }));

  A('bottleamounts', 'people', 'Bottle Amounts', 'baby', '#0e7490', '2 months: about 4 oz a feed.',
    'Rough formula or breast milk amounts by age. Follow your baby’s cues and your doctor.',
    'bottle amounts formula ounces by age feeding baby how much milk',
    ref({ title: 'Bottle Amounts', sub: 'Typical per feed. Babies vary.', note: 'Ask your paediatrician about your baby.', sections: [
      ['Age', [['First week', '1–2 oz · every 2–3 hours'], ['2 weeks–1 month', '2–4 oz'], ['2 months', '4–5 oz · every 3–4 hours'], ['4 months', '4–6 oz'], ['6 months', '6–8 oz · plus solids']]]] }));

  A('diapersizes', 'people', 'Diaper Sizes', 'baby', '#c2417a', 'Size 3: 16 to 28 lb.',
    'Diaper sizes by baby weight. Size up when they leak or leave marks.',
    'diaper sizes weight chart newborn size 1 2 3 4 5 6 when to size up',
    ref({ title: 'Diaper Sizes', sub: 'By weight. Brands differ a little.', sections: [
      ['Sizes', [['Newborn', 'Up to 10 lb'], ['Size 1', '8–14 lb'], ['Size 2', '12–18 lb'], ['Size 3', '16–28 lb'], ['Size 4', '22–37 lb'], ['Size 5', '27+ lb'], ['Size 6', '35+ lb']]]] }));

  A('teendriving', 'people', 'Teen Driving Rules', 'car', '#23201b', 'No phone, no friends for 6 months.',
    'House rules for a new teen driver, to agree on together.',
    'teen driving rules agreement contract new driver phone passengers curfew',
    checklist({ key: 'teendriving', title: 'Teen Driving Rules', sub: 'Agree on them together.', sections: [
      ['Rules', ['Phone away while driving', 'Seat belts for everyone', 'No passengers for the first months', 'Home by curfew', 'Text when you arrive', 'Never ride with an impaired driver', 'Call for a ride, no questions asked']]] }));

  A('collegeapps', 'people', 'College Applications', 'graduation-cap', '#6550e8', '3 of 8 sent.',
    'Each college application, its deadline and whether it’s in.',
    'college applications deadlines tracker early decision sent essays',
    records({ key: 'collegeapps', title: 'College Applications', fields: [['n', 'College'], ['d', 'Deadline', 'date'], ['t', 'Type, e.g. Early action']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'done', on: 'Sent', note: 'Sent' }, count: '# colleges, % sent', empty: 'Add a college.',
      seed: [{ n: 'State University', d: D(10), t: 'Early action' }, { n: 'City College', d: D(40), t: 'Regular' }] }));

  A('collegevisits', 'people', 'College Visits', 'map-pin', '#2f6fe4', 'Loved the campus, dorms so-so.',
    'Colleges you visited, with ratings and what stood out.',
    'college visits campus tours rating notes compare',
    records({ key: 'collegevisits', title: 'College Visits', fields: [['n', 'College'], ['r', 'Stars (1-5)', 'stars'], ['note', 'What stood out']], sort: { k: 'r', desc: true }, right: 'r', count: '# visits', empty: 'Add a visit.',
      seed: [{ n: 'State University', r: 4, note: 'Great campus, big classes' }, { n: 'Hill College', r: 5, note: 'Small, friendly' }] }));

  A('scholarships', 'people', 'Scholarships', 'medal', '#ca8a04', '$2,500 essay due Mar 1.',
    'Scholarships to apply for, the amount and the deadline.',
    'scholarships apply deadlines amounts college money essays',
    records({ key: 'scholarships', title: 'Scholarships', fields: [['n', 'Scholarship'], ['d', 'Deadline', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Applied', note: 'Applied' }, count: '# scholarships, % applied', empty: 'Add a scholarship.',
      seed: [{ n: 'Community essay award', d: D(70), a: 2500 }, { n: 'Rotary scholarship', d: D(95), a: 1000 }] }));

  A('gradparty', 'people', 'Graduation Party', 'party-popper', '#d93f4c', 'Photo board done.',
    'A checklist for throwing a graduation party.',
    'graduation party checklist plan open house food photos invitations',
    checklist({ key: 'gradparty', title: 'Graduation Party', sub: 'Start 6 weeks out.', sections: [
      ['Plan', ['Pick a date', 'Send invitations', 'Order cake', 'Plan food']],
      ['Make', ['Photo board', 'Decorations in school colours', 'Card box']],
      ['Day of', ['Set up tables and chairs', 'Ice and drinks', 'Trash bags']]] }));

  A('summerschedule', 'people', 'Summer Schedule', 'sun', '#ea7a24', 'Week 3: swim camp.',
    'Camps, trips and childcare for each week of the summer, so there are no gaps.',
    'summer schedule kids camps weeks childcare plan holidays',
    records({ key: 'summerschedule', title: 'Summer Schedule', fields: [['n', 'Plan'], ['d', 'Week of', 'date'], ['a', 'Cost', 'money']], sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# weeks planned, $ in all' }, empty: 'Add a week.',
      seed: [{ n: 'Swim camp', d: D(180), a: 250 }, { n: 'Grandparents', d: D(187), a: 0 }, { n: 'Art camp', d: D(194), a: 300 }] }));

  A('parentingschedule', 'people', 'Parenting Schedule', 'calendar', '#4338ca', 'With Dad from Friday.',
    'Which parent the kids are with, and handover days, for shared custody.',
    'parenting schedule custody co-parenting handover days kids weeks',
    records({ key: 'parentingschedule', title: 'Parenting Schedule', fields: [['n', 'With'], ['d', 'From', 'date'], ['note', 'Handover notes']], sort: { k: 'd' }, dueIn: 'd', pastFade: 'd', count: '# handovers', empty: 'Add a handover.',
      seed: [{ n: 'Dad', d: D(2), note: 'Pick up from school' }, { n: 'Mum', d: D(9), note: 'Sunday 5 pm' }] }));

  A('afterschoolqs', 'people', 'After-School Questions', 'message-circle', '#0f8a7e', 'Better than “How was school?”',
    'Questions that get kids talking about their day.',
    'after school questions kids talk about day conversation how was school',
    ref({ title: 'After-School Questions', sub: 'Ask one or two.', sections: [
      ['Questions', [['Best', 'What was the best part of today?'], ['Laugh', 'What made you laugh?'], ['Help', 'Who did you help today?'], ['Hard', 'What was hard?'], ['Lunch', 'Who did you sit with at lunch?'], ['Learn', 'Tell me one thing you learned.'], ['Change', 'If you were the teacher, what would you change?']]]] }));

  A('newfoods', 'people', 'New Foods Tried', 'utensils', '#3f7d3a', 'Tried broccoli. Verdict: maybe.',
    'For picky eaters: new foods they’ve tried and what they thought.',
    'new foods tried picky eater kids tasting liked disliked',
    records({ key: 'newfoods', title: 'New Foods Tried', fields: [['n', 'Food'], ['r', 'Liked it? (1-5)', 'stars'], ['d', 'Date', 'date']], sort: { k: 'd', desc: true }, right: 'r', count: '# foods tried', empty: 'Add a food.',
      seed: [{ n: 'Broccoli', r: 3, d: D(-2) }, { n: 'Mango', r: 5, d: D(-9) }, { n: 'Salmon', r: 2, d: D(-16) }] }));

  A('daycarebag', 'people', 'Daycare Bag', 'shopping-bag', '#c2417a', 'Spare clothes: check.',
    'What goes in the daycare bag each day.',
    'daycare bag checklist nursery preschool spare clothes diapers bottles',
    checklist({ key: 'daycarebag', title: 'Daycare Bag', sub: 'Pack the night before.', sections: [
      ['Every day', ['Bottles or lunch', 'Water cup', 'Diapers and wipes', 'Spare clothes', 'Comfort toy']],
      ['Check', ['Sun hat or warm hat', 'Labelled everything', 'Notes for the teacher']]] }));

  A('nannyhours', 'people', 'Nanny Hours', 'clock', '#7c5a3a', '38 hours this week.',
    'Hours worked by the nanny or sitter, with the total for payday.',
    'nanny hours log sitter timesheet weekly pay childcare',
    records({ key: 'nannyhours', title: 'Nanny Hours', fields: [['d', 'Date', 'date'], ['h', 'Hours', 'number', ' h'], ['note', 'Notes']], sort: { k: 'd', desc: true }, right: 'h', total: { k: 'h', label: '# days, $ hours' }, empty: 'Log a day.',
      seed: [{ d: D(-1), h: 8, note: '' }, { d: D(-2), h: 7.5, note: 'Left early' }] }));

  A('birthplan', 'people', 'Birth Plan', 'heart', '#c2417a', 'Dim lights, music, skin-to-skin.',
    'Your wishes for labour and birth, to talk over with your care team.',
    'birth plan labour delivery wishes pain relief hospital preferences pregnancy',
    checklist({ key: 'birthplan', title: 'Birth Plan', sub: 'Tick your wishes. Plans can change, and that’s OK.', sections: [
      ['Labour', ['Dim lights', 'My own music', 'Free to move around', 'Talk about pain relief options first']],
      ['After birth', ['Skin-to-skin right away', 'Delayed cord clamping', 'Partner cuts the cord', 'Breastfeeding help']],
      ['People', ['Partner present', 'Photos allowed']]] }));

  A('whototell', 'people', 'Who to Tell', 'phone', '#2f6fe4', 'Grandparents called, 6 to go.',
    'People to tell big news to, in order, ticked off as you go.',
    'who to tell big news announcement baby engagement call list',
    records({ key: 'whototell', title: 'Who to Tell', fields: [['n', 'Who'], ['h', 'How, e.g. Call']], toggle: { k: 'done', on: 'Told', note: 'Told' }, count: '# people, % told', empty: 'Add a person.',
      seed: [{ n: 'Parents', h: 'Visit' }, { n: 'Siblings', h: 'Call' }, { n: 'Best friends', h: 'Call' }, { n: 'Work', h: 'Email' }] }));

  A('leaveplan', 'people', 'Parental Leave Plan', 'briefcase', '#0e7490', 'Handover notes done.',
    'What to sort out before and during parental leave.',
    'parental leave maternity paternity plan work handover pay checklist',
    checklist({ key: 'leaveplan', title: 'Parental Leave Plan', sub: 'Start a few months before.', sections: [
      ['Work', ['Tell your manager', 'Leave dates agreed', 'Handover notes', 'Out-of-office set']],
      ['Money', ['Leave pay understood', 'Insurance: add the baby within 30 days', 'Budget for lower pay']],
      ['Back to work', ['Childcare booked', 'Return date confirmed']]] }));

  A('giftsbyage', 'people', 'Gift Ideas by Age', 'gift', '#d93f4c', 'Age 7: a LEGO set or art kit.',
    'Gift ideas for kids at each age, for birthdays and holidays.',
    'gift ideas by age kids children birthday toys present what to buy',
    ref({ title: 'Gift Ideas by Age', sub: 'Safe bets.', sections: [
      ['Little ones', [['1 year', 'Stacking cups, board books, push toy'], ['2–3', 'Blocks, play kitchen, ride-on'], ['4–5', 'Craft kit, puzzles, dress-up']]],
      ['School age', [['6–8', 'Building sets, art supplies, scooter'], ['9–11', 'Science kit, books, board game'], ['12–14', 'Headphones, gift card, sports gear'], ['15+', 'Experiences, gift card, something for their hobby']]]] }));

  A('toyrotation', 'people', 'Toy Rotation', 'package', '#ca8a04', 'Swap in bin 2 on Sunday.',
    'Which toys are in which bin, so you can rotate them and old toys feel new.',
    'toy rotation bins storage kids toys swap weekly declutter',
    records({ key: 'toyrotation', title: 'Toy Rotation', fields: [['n', 'Toy'], ['b', 'Bin']], group: 'b', sort: { k: 'b' }, count: '# toys', empty: 'Add a toy.',
      seed: [{ n: 'Train set', b: 'Bin 1' }, { n: 'Play dough', b: 'Bin 1' }, { n: 'Dinosaurs', b: 'Bin 2' }, { n: 'Puzzles', b: 'Bin 2' }] }));

  A('sleepneeds', 'people', 'Sleep Needs by Age', 'moon', '#4338ca', 'Age 8: 9 to 12 hours.',
    'How much sleep children and adults need at each age.',
    'sleep needs by age hours kids children teens adults bedtime how much',
    ref({ title: 'Sleep Needs by Age', sub: 'Hours in 24, including naps.', sections: [
      ['Ages', [['Babies 4–12 months', '12–16 hours'], ['1–2 years', '11–14 hours'], ['3–5 years', '10–13 hours'], ['6–12 years', '9–12 hours'], ['13–18 years', '8–10 hours'], ['Adults', '7–9 hours']]]] }));

  A('kidbikesizes', 'people', 'Kids’ Bike Sizes', 'bike', '#0f8a7e', '20-inch wheels for ages 6 to 9.',
    'Which bike wheel size fits a child, by age and height.',
    'kids bike sizes wheel size age height children bicycle 16 20 24 inch',
    ref({ title: 'Kids’ Bike Sizes', sub: 'Wheel size · age · height.', note: 'They should touch the ground with their toes.', sections: [
      ['Sizes', [['12 in', '2–4 yrs · 33–39 in'], ['16 in', '4–6 yrs · 39–47 in'], ['20 in', '6–9 yrs · 45–53 in'], ['24 in', '9–12 yrs · 51–59 in'], ['26 in', '12+ yrs · 57 in and up']]]] }));

  A('lunchnotes', 'people', 'Lunchbox Notes', 'heart', '#c2417a', '“You’ve got this!”',
    'Short notes to tuck into a lunchbox. Tap for one.',
    'lunchbox notes kids school love notes encouraging messages',
    picker({ key: 'lunchnotes', title: 'Lunchbox Notes', sub: 'Tap for a note to write.', button: 'Give me a note', placeholder: 'Add a note', items: ['You’ve got this!', 'Proud of you', 'Have the best day', 'Can’t wait to hear about your day', 'You are kind and brave', 'Try something new today', 'Love you to the moon', 'Smile, someone loves you', 'You make me laugh', 'High five!'] }));

  A('babycare', 'people', 'Baby Care Basics', 'baby', '#2f6fe4', 'Bath water: warm, not hot.',
    'Handy numbers for new parents: bath water, room temperature and safe sleep.',
    'baby care basics bath temperature room temperature safe sleep newborn tips',
    ref({ title: 'Baby Care Basics', sub: 'Ask your doctor about your baby.', sections: [
      ['Numbers', [['Bath water', 'About 100°F / 38°C'], ['Room', '68–72°F / 20–22°C'], ['Fever (under 3 months)', '100.4°F / 38°C or more: call the doctor']]],
      ['Safe sleep', [['On their back', 'Every sleep'], ['Bare crib', 'No pillows, bumpers or blankets'], ['Own space', 'Same room is good, not the same bed']]]] }));

  return list;
}
