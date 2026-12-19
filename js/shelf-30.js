// Shelf, part thirty: health and habits (guides, routines and calm).
import { checklist, ref, picker, timing } from './engines.js';
import { shelfOf } from './kit.js';

export function shelf30(doc) {
  const { list, A } = shelfOf(doc);
  const G = (key, name, icon, color, blurb, about, tags, sub, sections, note) =>
    A(key, 'health', name, icon, color, blurb, about, tags, ref({ title: name, sub, sections, note }));
  const C = (key, name, icon, color, blurb, about, tags, sub, sections) =>
    A(key, 'health', name, icon, color, blurb, about, tags, checklist({ key, title: name, sub, sections }));

  A('grounding', 'health', 'Grounding 5-4-3-2-1', 'leaf', '#0f8a7e', '5 things you can see…',
    'A calming exercise for anxious moments: notice 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.',
    'grounding 5 4 3 2 1 anxiety panic calm senses exercise',
    {
      css: '.big{text-align:center;padding:34px 18px;margin-top:16px}.big b{display:block;font:600 64px/1 var(--serif);margin:6px 0}.big p{font:500 22px/1.3 var(--serif);margin:10px 0 0}',
      body: '<h1>Grounding 5-4-3-2-1</h1><div class="mute">Take your time with each one.</div><div class="card big"><b id="n">5</b><p id="t"></p></div><button class="primary" id="nx" style="width:100%;margin-top:14px">Next</button>',
      js: `const S = [[5, 'things you can see'], [4, 'things you can touch'], [3, 'things you can hear'], [2, 'things you can smell'], [1, 'thing you can taste'], ['', 'Take a slow breath. You’re here.']]; let i = 0;
const show = () => { $('n').textContent = S[i][0]; $('t').textContent = S[i][1]; $('nx').textContent = i === S.length - 1 ? 'Start again' : 'Next'; };
$('nx').onclick = () => { i = (i + 1) % S.length; show(); }; show();`,
    });

  A('affirmations', 'health', 'Affirmations', 'heart', '#c2417a', 'I am doing my best, and that’s enough.',
    'Kind things to tell yourself. Tap for one, and add your own.',
    'affirmations positive self talk daily kind words confidence',
    picker({ key: 'affirmations', title: 'Affirmations', sub: 'Say it slowly.', button: 'Give me one', placeholder: 'Add your own', items: ['I am doing my best, and that’s enough.', 'I can handle hard things.', 'I’m allowed to rest.', 'Progress, not perfection.', 'I am learning and growing.', 'This feeling will pass.', 'I deserve kindness, including from me.', 'One step at a time.', 'I am proud of how far I’ve come.'] }));

  G('bodyscan', 'Body Scan', 'brain', '#6550e8', 'Start at your toes.',
    'A simple body scan to relax before sleep or during a stressful day.',
    'body scan relaxation meditation sleep tension release mindfulness',
    'Spend a few breaths on each part.', [
      ['Steps', [['1', 'Lie or sit comfortably, eyes closed'], ['2', 'Notice your feet and toes. Let them soften.'], ['3', 'Calves and knees'], ['4', 'Thighs and hips'], ['5', 'Belly and lower back. Breathe slowly.'], ['6', 'Chest and shoulders. Let them drop.'], ['7', 'Arms and hands'], ['8', 'Neck, jaw and face. Unclench your jaw.'], ['9', 'Notice your whole body breathing']]]]);

  C('winddown', 'Wind-Down Routine', 'moon', '#4338ca', 'Screens off at 10.',
    'An evening routine to help you fall asleep more easily.',
    'wind down routine bedtime evening sleep habits screens off relax',
    'Start an hour before bed.', [
      ['Evening', ['Dim the lights', 'Screens off', 'Set out tomorrow’s clothes', 'Write down tomorrow’s to-dos', 'Warm shower', 'Read a few pages', 'Lights out at the same time']]]);

  C('digitaldetox', 'Phone Break', 'phone', '#23201b', 'Notifications off, one week.',
    'Ways to spend less time on your phone. Tick the ones you’ve set up.',
    'digital detox phone break screen time less social media notifications',
    'Pick a few.', [
      ['Set up', ['Turn off non-human notifications', 'Move social apps off the home screen', 'Grayscale mode in the evening', 'Phone charges outside the bedroom', 'Use an alarm clock']],
      ['Habits', ['No phone for the first hour', 'Phone away at meals', 'One screen-free day a week']]]);

  G('feelings', 'Feelings Words', 'smile', '#ea7a24', 'Not just “fine”.',
    'Words for feelings, to help you name what you feel more exactly. Good for kids and grown-ups.',
    'feelings words emotions list feelings wheel name your feelings',
    'Naming it can help.', [
      ['Happy', [['Mild', 'content, calm, pleased'], ['Strong', 'joyful, excited, proud']]],
      ['Sad', [['Mild', 'down, disappointed, lonely'], ['Strong', 'heartbroken, hopeless, grieving']]],
      ['Angry', [['Mild', 'annoyed, frustrated, irritated'], ['Strong', 'furious, resentful']]],
      ['Scared', [['Mild', 'nervous, unsure, worried'], ['Strong', 'anxious, panicked, overwhelmed']]],
      ['Other', [['', 'tired, bored, embarrassed, jealous, grateful, hopeful']]]]);

  G('beginnerstrength', 'Beginner Strength Plan', 'dumbbell', '#d93f4c', 'Three days a week, full body.',
    'A simple full-body strength plan for beginners, three days a week.',
    'beginner strength training plan full body workout three days gym',
    'Mon, Wed, Fri. Add a little weight when it feels easy.', [
      ['Day A', [['Squat', '3 × 8'], ['Push-up or bench press', '3 × 8'], ['Row', '3 × 10'], ['Plank', '3 × 30 s']]],
      ['Day B', [['Deadlift or hip hinge', '3 × 8'], ['Overhead press', '3 × 8'], ['Lunges', '3 × 10 each leg'], ['Side plank', '3 × 20 s each']]]],
    'Alternate A and B. Ask a trainer to check your form.');

  G('bodyweight', 'Bodyweight Exercises', 'activity', '#3f7d3a', 'No gym needed.',
    'Exercises you can do anywhere with no equipment, with easier and harder versions.',
    'bodyweight exercises home workout no equipment push up squat plank',
    'Easier · harder.', [
      ['Upper', [['Push-up', 'Knees or wall · feet raised'], ['Dips (chair)', 'Bent knees · straight legs']]],
      ['Lower', [['Squat', 'To a chair · jump squat'], ['Lunge', 'Hold a wall · walking lunge'], ['Glute bridge', 'Two legs · one leg'], ['Calf raise', 'Two feet · one foot']]],
      ['Core', [['Plank', 'Knees · lift a leg'], ['Dead bug', 'Arms only · arms and legs'], ['Bird dog', '']]]]);

  C('warmup', 'Warm-Up Routine', 'flame', '#ea7a24', '5 minutes before you start.',
    'A five-minute warm-up before exercise.',
    'warm up routine before exercise dynamic stretches 5 minutes',
    'About 30 seconds each.', [
      ['Warm-up', ['March or jog on the spot', 'Arm circles', 'Leg swings', 'Hip circles', 'Bodyweight squats', 'Walking lunges', 'Torso twists']]]);

  G('foamroll', 'Foam Rolling', 'activity', '#0e7490', 'Roll slowly, pause on tight spots.',
    'How to foam roll the main muscle groups.',
    'foam rolling guide muscles recovery tight sore how to',
    '30–60 seconds per area. Avoid joints and the lower back.', [
      ['Areas', [['Calves', 'Sit, roller under calves, roll ankle to knee'], ['Hamstrings', 'Back of thighs'], ['Quads', 'Face down, front of thighs'], ['IT band side', 'Side of the thigh, gently'], ['Glutes', 'Sit on it, cross one ankle over'], ['Upper back', 'Hands behind head, roll mid-back']]]]);

  G('healthyswaps', 'Healthy Swaps', 'apple', '#3f7d3a', 'Sparkling water for soda.',
    'Easy swaps to eat a little better without giving up what you like.',
    'healthy swaps food substitutions eat better diet small changes',
    'Swap · for.', [
      ['Swaps', [['Soda', 'Sparkling water with fruit'], ['White bread', 'Whole grain'], ['Chips', 'Popcorn or nuts'], ['Sour cream', 'Greek yogurt'], ['Ice cream', 'Frozen banana blended'], ['Sugary cereal', 'Oats with fruit'], ['Fried', 'Air-fried or baked'], ['Creamy dressing', 'Olive oil and lemon']]]]);

  G('portions', 'Portion Sizes by Hand', 'utensils', '#ca8a04', 'Protein: your palm.',
    'Judge portions with your hand, no scales needed.',
    'portion sizes hand guide palm fist thumb serving size',
    'Per meal, roughly.', [
      ['Your hand', [['Palm', 'Protein: meat, fish, tofu'], ['Fist', 'Vegetables (1–2 fists)'], ['Cupped hand', 'Carbs: rice, pasta, potatoes'], ['Thumb', 'Fats: oil, butter, nut butter'], ['Two fingers', 'Cheese']]]]);

  G('nutrients', 'Where Nutrients Come From', 'carrot', '#d93f4c', 'Iron: beans, spinach, red meat.',
    'Good food sources of key vitamins and minerals.',
    'nutrients food sources iron calcium fiber vitamin d potassium b12',
    'Some good sources.', [
      ['Minerals', [['Iron', 'Red meat, beans, lentils, spinach, fortified cereal'], ['Calcium', 'Dairy, fortified plant milk, tofu, kale'], ['Potassium', 'Bananas, potatoes, beans, yogurt'], ['Magnesium', 'Nuts, seeds, whole grains']]],
      ['Vitamins', [['Vitamin D', 'Sunlight, oily fish, eggs, fortified milk'], ['Vitamin C', 'Citrus, peppers, strawberries, broccoli'], ['B12', 'Meat, fish, eggs, dairy, fortified foods'], ['Folate', 'Leafy greens, beans']]],
      ['Fibre', [['Best', 'Beans, oats, berries, whole grains, veg']]]]);

  G('allergens', 'Food Allergens', 'bell', '#d93f4c', 'The big nine.',
    'The nine major food allergens that US labels must list, and where they hide.',
    'food allergens major nine peanuts tree nuts milk eggs soy wheat fish shellfish sesame labels',
    'Labels must list these in the US.', [
      ['Allergens', [['Milk', 'Butter, cheese, whey, casein'], ['Eggs', 'Baked goods, mayo, pasta'], ['Peanuts', 'Sauces, candy, baked goods'], ['Tree nuts', 'Pesto, desserts, cereals'], ['Wheat', 'Bread, pasta, sauces, soy sauce'], ['Soy', 'Many packaged foods'], ['Fish', 'Worcestershire, Caesar dressing'], ['Shellfish', 'Shrimp, crab, lobster'], ['Sesame', 'Hummus, buns, dressings']]]],
    'Always read the label. Recipes change.');

  G('glutenfree', 'Gluten-Free Swaps', 'leaf', '#b45309', 'Tamari for soy sauce.',
    'Gluten-free swaps for everyday foods, and hidden sources of gluten.',
    'gluten free swaps celiac substitutes hidden gluten foods',
    'Swap · for.', [
      ['Swaps', [['Pasta', 'Rice, corn or lentil pasta'], ['Soy sauce', 'Tamari'], ['Flour', 'Gluten-free blend, almond flour'], ['Breadcrumbs', 'Crushed rice crackers'], ['Beer', 'Gluten-free beer, cider']]],
      ['Watch for', [['Hidden gluten', 'Soups, sauces, gravy, malt, some oats']]]]);

  G('labels', 'Reading Food Labels', 'file-text', '#4338ca', 'Check the serving size first.',
    'How to read a nutrition label quickly.',
    'reading nutrition labels food label how to serving size percent daily value',
    'Top to bottom.', [
      ['Steps', [['Serving size', 'Everything is per serving. How many are you eating?'], ['Calories', 'Per serving'], ['% Daily Value', '5% or less is low, 20% or more is high'], ['Want less', 'Saturated fat, sodium, added sugars'], ['Want more', 'Fibre, protein, vitamin D, calcium, iron, potassium'], ['Ingredients', 'Listed most to least']]]]);

  G('hungerscale', 'Hunger Scale', 'gauge', '#ca8a04', 'Eat at 3, stop at 6.',
    'A 1 to 10 hunger scale to help you notice when you’re hungry and when you’re full.',
    'hunger scale mindful eating full hungry 1 to 10',
    'Try eating around 3–4 and stopping at 6–7.', [
      ['Scale', [['1–2', 'Starving, shaky, irritable'], ['3–4', 'Hungry, ready to eat'], ['5', 'Neutral'], ['6–7', 'Satisfied, comfortable'], ['8', 'Full'], ['9–10', 'Stuffed, uncomfortable']]]]);

  G('vitals', 'Normal Vital Signs', 'heart-pulse', '#d93f4c', 'Resting pulse: 60 to 100.',
    'Typical ranges for adult vital signs: pulse, breathing, temperature, blood pressure, oxygen.',
    'normal vital signs adult pulse heart rate breathing temperature blood pressure oxygen',
    'Typical adult ranges at rest.', [
      ['Adults', [['Heart rate', '60–100 beats a minute'], ['Breathing', '12–20 breaths a minute'], ['Temperature', '97–99°F / 36.1–37.2°C'], ['Blood pressure', 'Under 120/80'], ['Oxygen (SpO2)', '95–100%']]]],
    'Athletes often have lower heart rates. Ask your doctor what’s normal for you.');

  G('whentohelp', 'When to Get Help Fast', 'bell', '#d93f4c', 'Face drooping? Call 911.',
    'Warning signs that need emergency care right away.',
    'emergency warning signs stroke heart attack call 911 when to go to er',
    'Call 911 (or your local number). Don’t drive yourself.', [
      ['Stroke (BE FAST)', [['Balance', 'Sudden loss'], ['Eyes', 'Sudden vision change'], ['Face', 'Drooping'], ['Arms', 'Weakness on one side'], ['Speech', 'Slurred or strange'], ['Time', 'Call now']]],
      ['Heart attack', [['Signs', 'Chest pressure, pain in arm, jaw or back, short of breath, cold sweat, nausea']]],
      ['Also call', [['', 'Trouble breathing, severe bleeding, fainting, severe allergic reaction, thoughts of self-harm (988)']]]]);

  C('hospitalstay', 'Hospital Stay Bag', 'shopping-bag', '#0e7490', 'Long charger, own pillow.',
    'What to pack for a planned hospital stay.',
    'hospital stay bag packing adult surgery overnight checklist',
    'For a planned stay.', [
      ['Papers', ['ID and insurance card', 'List of medicines', 'Doctor’s contact']],
      ['Comfort', ['Long phone charger', 'Own pillow', 'Slippers with grip', 'Loose clothes to go home in', 'Earplugs and eye mask', 'Lip balm']],
      ['Leave at home', ['Jewellery', 'Cash']]]);

  C('surgeryprep', 'Before Surgery', 'stethoscope', '#6550e8', 'Nothing to eat after midnight.',
    'Common things to sort out before a planned surgery. Follow your care team’s instructions first.',
    'surgery prep before operation checklist fasting ride home recovery',
    'Your surgeon’s instructions come first.', [
      ['Before', ['Ask which medicines to stop', 'Arrange a ride home', 'Someone to stay the first night', 'Stock easy meals', 'Set up a recovery spot']],
      ['Day before', ['Fasting time confirmed', 'Shower as instructed', 'Remove nail polish and jewellery']]]);

  G('coldflu', 'Cold and Flu Care', 'thermometer', '#2f6fe4', 'Rest, fluids, honey for the cough.',
    'Home care for colds and flu, and when to see a doctor.',
    'cold flu care home remedies rest fluids fever when to see doctor',
    'Most colds pass in 7–10 days.', [
      ['Home care', [['Rest', 'As much as you can'], ['Fluids', 'Water, tea, soup'], ['Sore throat', 'Warm salt-water gargle, honey (not under 1 year)'], ['Stuffy nose', 'Steam, saline spray'], ['Fever and aches', 'Ask a pharmacist which pain reliever fits']]],
      ['See a doctor', [['', 'Trouble breathing, fever over 3 days, chest pain, getting better then worse, dehydration']]]]);

  G('tickcheck', 'Tick Check', 'leaf', '#3f7d3a', 'Check behind the knees.',
    'Where to check for ticks after being outdoors, and how to remove one.',
    'tick check removal lyme disease hiking outdoors where to look',
    'After every hike or yard work.', [
      ['Check', [['Places', 'Hairline, behind ears, armpits, waist, behind knees, between legs'], ['Also', 'Pets and gear']]],
      ['Remove', [['1', 'Fine tweezers, grip close to the skin'], ['2', 'Pull straight up, steady'], ['3', 'Clean with alcohol or soap'], ['4', 'Note the date']]],
      ['Call a doctor', [['', 'Rash or fever in the weeks after']]]]);

  G('posture', 'Posture Tips', 'activity', '#7c5a3a', 'Ears over shoulders.',
    'Simple posture cues for sitting, standing and using your phone.',
    'posture tips sitting standing phone neck back alignment',
    'Check in a few times a day.', [
      ['Standing', [['Ears', 'Over shoulders'], ['Shoulders', 'Down and back'], ['Weight', 'Even on both feet']]],
      ['Sitting', [['Feet', 'Flat on the floor'], ['Back', 'Against the chair'], ['Hips', 'Slightly above knees']]],
      ['Phone', [['Raise it', 'To eye level, not your head down']]]]);

  G('desksetup', 'Desk Setup', 'briefcase', '#4338ca', 'Top of screen at eye level.',
    'How to set up a desk so your neck, back and wrists don’t ache.',
    'desk setup ergonomics monitor height chair keyboard home office',
    'Small changes help.', [
      ['Setup', [['Screen', 'Arm’s length, top at eye level'], ['Chair', 'Feet flat, knees about 90°'], ['Keyboard', 'Elbows at 90°, wrists straight'], ['Laptop', 'Raise it and use a separate keyboard'], ['Light', 'Window to the side, not behind the screen']]],
      ['Habits', [['Move', 'Stand up every 30–60 minutes'], ['Eyes', 'Every 20 min, look 20 ft away for 20 s']]]]);

  C('morningroutine', 'Morning Routine', 'sun', '#ca8a04', 'Water before coffee.',
    'A simple morning routine to start the day well. Make it yours.',
    'morning routine habits start the day checklist wake up',
    'Untick it all each night.', [
      ['Morning', ['Glass of water', 'Make the bed', 'Stretch for 5 minutes', 'Daylight or a short walk', 'Breakfast with protein', 'Look at today’s plan']]]);

  C('weeklyreset', 'Weekly Reset', 'repeat', '#0f8a7e', 'Sunday: plan the week.',
    'A Sunday routine to start the week organised and calm.',
    'weekly reset sunday routine plan week meal prep laundry calendar',
    'An hour on Sunday.', [
      ['Plan', ['Check the calendar', 'Plan meals', 'Grocery list', 'Plan workouts']],
      ['Reset', ['Laundry', 'Clean sheets', 'Clear the fridge', 'Tidy the bag or car']],
      ['You', ['Something fun booked', 'Early night']]]);

  A('movemore', 'health', 'Ways to Move More', 'footprints', '#3f7d3a', 'Take the stairs.',
    'Small ways to fit more movement into your day. Tap for one.',
    'ways to move more activity ideas steps walk daily movement',
    picker({ key: 'movemore', title: 'Ways to Move More', sub: 'Tap for one.', button: 'Give me an idea', placeholder: 'Add an idea', items: ['Take the stairs', 'Walk while on a phone call', 'Park farther away', '10 squats while the kettle boils', 'Walk after dinner', 'Dance to one song', 'Stretch during TV ads', 'Walk to a coworker instead of messaging', 'Carry groceries in two trips'] }));

  A('stressrelief', 'health', 'Stress Relief Ideas', 'leaf', '#6550e8', 'Five slow breaths.',
    'Quick things to do when you feel stressed. Tap for one.',
    'stress relief ideas calm down quick anxiety relax tips',
    picker({ key: 'stressrelief', title: 'Stress Relief Ideas', sub: 'Tap for one.', button: 'Help me calm down', placeholder: 'Add an idea', items: ['Five slow breaths, out longer than in', 'Step outside for 2 minutes', 'Splash cold water on your face', 'Text a friend', 'Write down what’s on your mind', 'Stretch your shoulders and neck', 'Listen to one favourite song', 'Tidy one small thing', 'Make a warm drink'] }));

  A('kegel', 'health', 'Pelvic Floor Timer', 'timer', '#c2417a', 'Squeeze 5, relax 5, ten times.',
    'A timer for pelvic floor (Kegel) exercises: squeeze, then relax, for a set number of reps.',
    'kegel pelvic floor exercises timer squeeze relax reps postpartum',
    {
      css: '.big{text-align:center;padding:34px 16px;margin-top:16px}.big b{display:block;font:600 48px/1.1 var(--serif);margin:8px 0}.sq b{color:var(--accent)}',
      body: '<h1>Pelvic Floor Timer</h1><div class="mute">Squeeze 5 seconds, relax 5 seconds, 10 times.</div><div class="card big" id="c"><span class="mute" id="r">Ready</span><b id="t">Start</b><span class="mute" id="s"></span></div><button class="primary" id="go" style="width:100%;margin-top:14px">Start</button>',
      js: timing + `let t = null;
$('go').onclick = () => { if (t) { clearInterval(t); t = null; $('go').textContent = 'Start'; $('t').textContent = 'Stopped'; return; } let rep = 1, sq = true, left = 5; $('go').textContent = 'Stop';
  const show = () => { $('t').textContent = sq ? 'Squeeze' : 'Relax'; $('c').className = 'card big' + (sq ? ' sq' : ''); $('s').textContent = left + ' s'; $('r').textContent = 'Rep ' + rep + ' of 10'; }; show();
  t = setInterval(() => { left--; if (left <= 0) { if (!sq) rep++; sq = !sq; left = 5; if (rep > 10) { clearInterval(t); t = null; beep(); $('t').textContent = 'Done!'; $('s').textContent = ''; $('go').textContent = 'Start'; return; } } show(); }, 1000); };`,
    });

  G('neckstretches', 'Neck and Shoulder Stretches', 'activity', '#0e7490', 'Ear to shoulder, 20 seconds.',
    'Gentle stretches for a stiff neck and shoulders, good for desk days.',
    'neck shoulder stretches stiff desk tension relief gentle',
    'Gently, no bouncing. 20–30 seconds each.', [
      ['Stretches', [['Ear to shoulder', 'Each side'], ['Chin tuck', 'Pull chin straight back, hold 5 s, ×10'], ['Look over shoulder', 'Each side'], ['Shoulder rolls', 'Backwards ×10'], ['Doorway chest stretch', 'Forearms on the frame, lean through'], ['Upper back hug', 'Hug yourself, round your back']]]],
    'Stop if anything causes sharp pain or tingling.');

  G('backstretches', 'Lower Back Stretches', 'activity', '#7c5a3a', 'Knees to chest.',
    'Gentle stretches for a stiff lower back.',
    'lower back stretches pain stiffness relief knees to chest cat cow',
    'Slowly. 20–30 seconds or 10 reps.', [
      ['Stretches', [['Knees to chest', 'Lying on your back'], ['Cat-cow', 'On hands and knees, arch then round'], ['Child’s pose', 'Sit back on heels, arms forward'], ['Lying twist', 'Knees to one side, then the other'], ['Pelvic tilt', 'Flatten the back to the floor, ×10'], ['Figure-four', 'Ankle on opposite knee, pull gently']]]],
    'See a doctor for back pain with numbness, weakness or after a fall.');

  G('balance', 'Balance Exercises', 'activity', '#3f7d3a', 'Stand on one foot, hold the counter.',
    'Simple balance exercises to help prevent falls, especially as we get older.',
    'balance exercises fall prevention seniors older adults stability',
    'Stand by a counter or sturdy chair.', [
      ['Exercises', [['One-leg stand', '10–30 s each side'], ['Heel-to-toe walk', '20 steps along a counter'], ['Sit to stand', 'Without hands, ×10'], ['Heel raises', '×15'], ['Side leg raise', '×10 each side']]]]);

  G('bpcategories', 'Blood Pressure Numbers', 'heart-pulse', '#d93f4c', '120/80 or under is normal.',
    'What blood pressure readings mean, by the American Heart Association’s categories.',
    'blood pressure categories numbers normal elevated stage 1 stage 2 hypertension',
    'Top / bottom number.', [
      ['Categories', [['Normal', 'Under 120 and under 80'], ['Elevated', '120–129 and under 80'], ['Stage 1 high', '130–139 or 80–89'], ['Stage 2 high', '140+ or 90+'], ['Crisis', 'Over 180 and/or over 120: get help now']]]],
    'One high reading isn’t a diagnosis. Talk to your doctor.');

  G('heatillness', 'Heat Illness Signs', 'sun', '#ea7a24', 'Confused and hot? Call 911.',
    'Signs of heat exhaustion and heat stroke, and what to do.',
    'heat exhaustion heat stroke signs symptoms hot weather what to do',
    'Act fast in hot weather.', [
      ['Heat exhaustion', [['Signs', 'Heavy sweating, cold clammy skin, dizziness, nausea, cramps'], ['Do', 'Cool place, loosen clothes, sip water, cool cloths']]],
      ['Heat stroke (emergency)', [['Signs', 'Very hot skin, confusion, fainting, fast pulse'], ['Do', 'Call 911, cool them fast while you wait']]]]);

  G('runnerstretches', 'Stretches for Runners', 'footprints', '#2f6fe4', 'Calves after every run.',
    'Stretches to do after a run.',
    'stretches for runners after run calves hamstrings quads hips cool down',
    '30 seconds each side, after the run.', [
      ['After running', [['Calf', 'Hands on a wall, back leg straight'], ['Hamstring', 'Heel on a low step, lean forward'], ['Quad', 'Hold your ankle behind you'], ['Hip flexor', 'Lunge, back knee down'], ['Glute', 'Figure-four, seated or lying'], ['IT band', 'Cross legs, lean to the side']]]]);

  return list;
}
