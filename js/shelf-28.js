// Shelf, part twenty-eight: fun and games (hobbies, music and making things).
import { records, checklist, ref, picker } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf28(doc) {
  const { list, A } = shelfOf(doc);
  const P = (key, name, icon, color, blurb, about, tags, sub, button, items) =>
    A(key, 'fun', name, icon, color, blurb, about, tags, picker({ key, title: name, sub, button, placeholder: 'Add your own', items }));

  A('moviediary', 'fun', 'Movie Diary', 'film', '#d93f4c', 'Saw it Friday: 4 stars.',
    'Every movie you watch, when, and how you rated it.',
    'movie diary films watched ratings log letterboxd style reviews',
    records({ key: 'moviediary', title: 'Movie Diary', fields: [['n', 'Movie'], ['d', 'Watched', 'date'], ['r', 'Stars (1-5)', 'stars'], ['note', 'Thoughts']], sort: { k: 'd', desc: true }, right: 'r', count: '# movies', empty: 'Log a movie.',
      seed: [{ n: 'The Wild Robot', d: D(-2), r: 5, note: 'Cried twice' }, { n: 'Dune: Part Two', d: D(-15), r: 4, note: '' }] }));

  A('vinyl', 'fun', 'Record Collection', 'music', '#23201b', '142 records, mostly jazz.',
    'Your vinyl records by artist, with the ones still on your wish list.',
    'vinyl record collection albums lp artist wish list music',
    records({ key: 'vinyl', title: 'Record Collection', fields: [['n', 'Album'], ['a', 'Artist'], ['g', 'Genre']], group: 'g', sort: { k: 'a' }, count: '# records', empty: 'Add a record.',
      seed: [{ n: 'Kind of Blue', a: 'Miles Davis', g: 'Jazz' }, { n: 'Rumours', a: 'Fleetwood Mac', g: 'Rock' }, { n: 'Blue', a: 'Joni Mitchell', g: 'Folk' }] }));

  A('beers', 'fun', 'Beer Ratings', 'star', '#ca8a04', 'The hazy IPA: 4 stars.',
    'Beers you’ve tried, with style and rating, so you remember the good ones.',
    'beer ratings tasting log craft beer ipa stout styles favourites',
    records({ key: 'beers', title: 'Beer Ratings', fields: [['n', 'Beer'], ['s', 'Style'], ['r', 'Stars (1-5)', 'stars']], sort: { k: 'r', desc: true }, right: 'r', count: '# beers', empty: 'Add a beer.',
      seed: [{ n: 'River Haze', s: 'Hazy IPA', r: 4 }, { n: 'Oatmeal stout', s: 'Stout', r: 5 }, { n: 'Light lager', s: 'Lager', r: 2 }] }));

  A('buildingsets', 'fun', 'Building Sets', 'package', '#d93f4c', '12 sets, 3 still to build.',
    'Your brick building sets: built, still in the box, or on the wish list.',
    'building sets bricks collection built wish list kits toys',
    records({ key: 'buildingsets', title: 'Building Sets', fields: [['n', 'Set'], ['p', 'Pieces', 'number', ' pcs']], toggle: { k: 'done', on: 'Built', note: 'Built' }, count: '# sets, % built', empty: 'Add a set.',
      seed: [{ n: 'Space shuttle', p: 2354 }, { n: 'Flower bouquet', p: 756 }, { n: 'Treehouse', p: 3036 }] }));

  A('tradingcards', 'fun', 'Trading Cards', 'layout-grid', '#6550e8', 'Need 14 more for the set.',
    'Cards you have and still need for a set, with doubles to trade.',
    'trading cards collection set needed doubles swap sports cards',
    records({ key: 'tradingcards', title: 'Trading Cards', fields: [['n', 'Card'], ['s', 'Set'], ['q', 'How many', 'number']], group: 's', count: '# cards', empty: 'Add a card.',
      seed: [{ n: '#12', s: 'Base set', q: 2 }, { n: '#45', s: 'Base set', q: 1 }, { n: '#3', s: 'Rookies', q: 1 }] }));

  A('yarnstash', 'fun', 'Yarn Stash', 'scissors', '#c2417a', '6 skeins of the blue merino.',
    'Your yarn: colour, weight and how much, so you know what you can make.',
    'yarn stash knitting crochet skeins colour weight inventory',
    records({ key: 'yarnstash', title: 'Yarn Stash', fields: [['n', 'Yarn and colour'], ['w', 'Weight, e.g. DK'], ['q', 'Skeins', 'number']], group: 'w', count: '# yarns', empty: 'Add a yarn.',
      seed: [{ n: 'Merino, ocean blue', w: 'DK', q: 6 }, { n: 'Cotton, cream', w: 'Worsted', q: 4 }, { n: 'Sock yarn, stripes', w: 'Fingering', q: 2 }] }));

  A('sewingpatterns', 'fun', 'Sewing Patterns', 'scissors', '#0f8a7e', 'Tote bag next, then the skirt.',
    'Sewing patterns you own or want to try, with fabric needed.',
    'sewing patterns projects fabric needed list to try made',
    records({ key: 'sewingpatterns', title: 'Sewing Patterns', fields: [['n', 'Pattern'], ['f', 'Fabric needed']], toggle: { k: 'done', on: 'Sewn', note: 'Sewn' }, count: '# patterns, % sewn', empty: 'Add a pattern.',
      seed: [{ n: 'Tote bag', f: '1 yd canvas' }, { n: 'A-line skirt', f: '2 yd cotton' }] }));

  A('camerasettings', 'fun', 'Camera Settings', 'camera', '#2f6fe4', 'Sports: 1/1000 s or faster.',
    'Starting camera settings for common shots, for anyone moving off auto.',
    'camera settings cheat sheet aperture shutter speed iso photography beginner',
    ref({ title: 'Camera Settings', sub: 'Starting points. Shutter · aperture · ISO.', sections: [
      ['Shots', [['Portrait', '1/200 · f/2.8 · ISO 100–400'], ['Landscape', '1/125 · f/8–11 · ISO 100, tripod'], ['Sports and kids', '1/1000 · f/4 · auto ISO'], ['Indoors', '1/60 · f/2 · ISO 1600'], ['Night sky', '20 s · f/2.8 · ISO 3200, tripod'], ['Fireworks', '2–4 s · f/8 · ISO 100, tripod']]],
      ['Basics', [['Shutter', 'Faster freezes motion'], ['Aperture', 'Lower f-number blurs the background'], ['ISO', 'Higher is brighter but grainier']]]] }));

  A('songstolearn', 'fun', 'Songs to Learn', 'music', '#ea7a24', '3 learned, 5 to go.',
    'Songs you want to learn on your instrument, ticked off as you master them.',
    'songs to learn guitar piano instrument practice list learned',
    records({ key: 'songstolearn', title: 'Songs to Learn', fields: [['n', 'Song'], ['a', 'Artist'], ['i', 'Instrument']], toggle: { k: 'done', on: 'Learned', note: 'Learned' }, count: '# songs, % learned', empty: 'Add a song.',
      seed: [{ n: 'Wonderwall', a: 'Oasis', i: 'Guitar' }, { n: 'Let It Be', a: 'The Beatles', i: 'Piano' }] }));

  A('ukulele', 'fun', 'Ukulele Chords', 'music', '#b45309', 'C: just the ring finger.',
    'Finger positions for the most common ukulele chords. Strings G C E A, numbers are frets.',
    'ukulele chords chart beginner c g am f finger positions',
    ref({ title: 'Ukulele Chords', sub: 'Frets on G-C-E-A. 0 means open.', sections: [
      ['First chords', [['C', '0 0 0 3'], ['Am', '2 0 0 0'], ['F', '2 0 1 0'], ['G', '0 2 3 2']]],
      ['Next', [['D', '2 2 2 0'], ['Em', '0 4 3 2'], ['A', '2 1 0 0'], ['G7', '0 2 1 2'], ['Dm', '2 2 1 0'], ['E7', '1 2 0 2']]]] }));

  P('journalprompts', 'Journal Prompts', 'notebook-pen', '#6550e8', 'What surprised you this week?',
    'Prompts for a journal or diary when you don’t know what to write. Tap for one.',
    'journal prompts writing ideas diary reflection questions daily',
    'Write for five minutes.', 'Give me a prompt',
    ['What surprised you this week?', 'Describe a perfect ordinary day.', 'What are you looking forward to?', 'Write a letter to yourself five years ago.', 'What did you learn recently?', 'Who made you smile today, and why?', 'What would you do with a free afternoon?', 'Describe a place you felt at peace.', 'What’s a habit you want to start?', 'What are three things you’re proud of?']);

  A('poemforms', 'fun', 'Poem Forms', 'pencil', '#4338ca', 'Haiku: 5, 7, 5.',
    'The rules for common poem forms, to try your hand.',
    'poem forms haiku limerick sonnet acrostic cinquain poetry rules',
    ref({ title: 'Poem Forms', sub: 'Pick one and try it.', sections: [
      ['Short', [['Haiku', '3 lines: 5, 7, 5 syllables, often nature'], ['Cinquain', '5 lines: 2, 4, 6, 8, 2 syllables'], ['Couplet', '2 rhyming lines'], ['Acrostic', 'First letters spell a word']]],
      ['Longer', [['Limerick', '5 lines, AABBA, bouncy and funny'], ['Sonnet', '14 lines, often ABAB CDCD EFEF GG'], ['Free verse', 'No set rhyme or rhythm']]]] }));

  A('writinglog', 'fun', 'Writing Log', 'file-text', '#0e7490', '12,400 words this month.',
    'Log how much you write each day, with your running total.',
    'writing log word count daily novel writing goal progress',
    records({ key: 'writinglog', title: 'Writing Log', fields: [['d', 'Date', 'date'], ['w', 'Words', 'number', ' words'], ['note', 'Project']], sort: { k: 'd', desc: true }, right: 'w', total: { k: 'w', label: '# sessions, $ words' }, empty: 'Log a session.',
      seed: [{ d: D(-1), w: 850, note: 'Novel' }, { d: D(-2), w: 1200, note: 'Novel' }, { d: D(-4), w: 400, note: 'Blog' }] }));

  A('readingchallenge', 'fun', 'Reading Challenge', 'book-open', '#3f7d3a', '9 of 20 prompts done.',
    'A year of reading prompts to try books you’d never have picked. Tick them off.',
    'reading challenge prompts year books genres list try new',
    checklist({ key: 'readingchallenge', title: 'Reading Challenge', sub: 'One book for each.', sections: [
      ['Prompts', ['A book from another country', 'A classic you never read', 'A book a friend loves', 'A memoir', 'A book over 500 pages', 'A book of poems', 'A mystery', 'A book set where you live', 'A book published this year', 'A children’s book', 'A book about science', 'A book with a one-word title']]] }));

  A('quotes', 'fun', 'Quotes I Like', 'bookmark', '#c2417a', 'Lines worth keeping.',
    'Quotes and lines you want to remember, from books, films and people.',
    'quotes i like favourite lines sayings book quotes collection',
    records({ key: 'quotes', title: 'Quotes I Like', fields: [['n', 'Quote'], ['w', 'Who or where from']], count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Not all those who wander are lost.', w: 'J.R.R. Tolkien' }, { n: 'Be kind, for everyone is fighting a hard battle.', w: 'Often attributed to Ian Maclaren' }] }));

  A('gamewinners', 'fun', 'Game Night Winners', 'trophy', '#ca8a04', 'Mum leads with 7 wins.',
    'Who won each game on game night. Bragging rights, recorded.',
    'game night winners log board games who won history family',
    records({ key: 'gamewinners', title: 'Game Night Winners', fields: [['n', 'Game'], ['w', 'Winner'], ['d', 'Date', 'date']], group: 'w', sort: { k: 'd', desc: true }, count: '# games played', empty: 'Log a game.',
      seed: [{ n: 'Ticket to Ride', w: 'Mum', d: D(-3) }, { n: 'Uno', w: 'Leo', d: D(-3) }, { n: 'Catan', w: 'Mum', d: D(-10) }] }));

  A('friendlybets', 'fun', 'Friendly Bets', 'scale', '#d93f4c', 'Loser buys pizza.',
    'Bets with friends and family: what was bet, the stakes, and who won.',
    'friendly bets wagers friends family who won stakes loser buys',
    records({ key: 'friendlybets', title: 'Friendly Bets', fields: [['n', 'The bet'], ['s', 'Stakes'], ['w', 'Winner']], toggle: { k: 'done', on: 'Settled', note: 'Settled' }, count: '# bets', empty: 'Add a bet.',
      seed: [{ n: 'It snows before Christmas', s: 'Loser buys pizza', w: '' }, { n: 'Who finishes the puzzle first', s: 'Dishes for a week', w: 'Sam' }] }));

  A('escaperooms', 'fun', 'Escape Rooms', 'key', '#23201b', 'Out with 4 minutes to spare.',
    'Escape rooms you’ve done, your time, and whether you got out.',
    'escape rooms done time escaped rating team puzzle',
    records({ key: 'escaperooms', title: 'Escape Rooms', fields: [['n', 'Room'], ['t', 'Time'], ['r', 'Stars (1-5)', 'stars']], right: 'r', toggle: { k: 'out', on: 'Escaped', note: 'Escaped' }, count: '# rooms, % escaped', empty: 'Add a room.',
      seed: [{ n: 'The Lab', t: '56:10', r: 5 }, { n: 'Pirate Ship', t: 'Ran out', r: 4 }] }));

  A('zoohunt', 'fun', 'Zoo Animal Hunt', 'paw-print', '#3f7d3a', 'Spotted the giraffe!',
    'A spotting list for kids at the zoo. Tick each animal when you see it.',
    'zoo animal hunt kids checklist spotting game day out',
    checklist({ key: 'zoohunt', title: 'Zoo Animal Hunt', sub: 'Tick them off!', sections: [
      ['Big animals', ['Elephant', 'Giraffe', 'Lion', 'Tiger', 'Zebra', 'Rhino', 'Hippo', 'Gorilla']],
      ['Smaller', ['Penguin', 'Flamingo', 'Meerkat', 'Red panda', 'Otter', 'Snake', 'Tortoise', 'Parrot']]] }));

  A('dailypuzzles', 'fun', 'Daily Puzzle Times', 'timer', '#0e7490', 'Crossword in 11 minutes.',
    'Your times for the daily crossword, sudoku or other puzzles.',
    'daily puzzle times crossword sudoku solve time log record',
    records({ key: 'dailypuzzles', title: 'Daily Puzzle Times', fields: [['n', 'Puzzle'], ['d', 'Date', 'date'], ['t', 'Time, e.g. 11:42']], group: 'n', sort: { k: 'd', desc: true }, count: '# solves', empty: 'Log a solve.',
      seed: [{ n: 'Crossword', d: D(0), t: '11:42' }, { n: 'Sudoku', d: D(0), t: '6:15' }, { n: 'Crossword', d: D(-1), t: '14:05' }] }));

  A('partyplaylist', 'fun', 'Party Playlist', 'headphones', '#c2417a', '24 songs, everyone dances.',
    'Songs for a party playlist, sorted into warm-up, dance and wind-down.',
    'party playlist songs music dance list warm up wind down',
    records({ key: 'partyplaylist', title: 'Party Playlist', fields: [['n', 'Song'], ['a', 'Artist'], ['p', 'Part, e.g. Dance']], group: 'p', count: '# songs', empty: 'Add a song.',
      seed: [{ n: 'September', a: 'Earth, Wind & Fire', p: 'Dance' }, { n: 'Dancing Queen', a: 'ABBA', p: 'Dance' }, { n: 'Golden Hour', a: 'JVKE', p: 'Wind-down' }] }));

  P('hobbiestry', 'Hobbies to Try', 'sparkles', '#ea7a24', 'Try pottery?',
    'Ideas for a new hobby. Tap for one.',
    'hobbies to try new hobby ideas random pastime adults',
    'Tap for an idea.', 'Suggest a hobby',
    ['Pottery', 'Birdwatching', 'Rock climbing', 'Baking bread', 'Learning a language', 'Watercolour painting', 'Chess', 'Gardening', 'Knitting', 'Photography', 'Running', 'Woodworking', 'Calligraphy', 'Dancing']);

  A('comics', 'fun', 'Comics and Graphic Novels', 'book', '#6550e8', 'Up to issue 23.',
    'Comics, manga and graphic novels you’re reading, and where you’re up to.',
    'comics graphic novels manga reading list series issue volume',
    records({ key: 'comics', title: 'Comics and Graphic Novels', fields: [['n', 'Series'], ['u', 'Up to']], toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# series', empty: 'Add a series.',
      seed: [{ n: 'Saga', u: 'Volume 6' }, { n: 'Bone', u: 'Book 3' }] }));

  A('audiobooks', 'fun', 'Audiobooks', 'headphones', '#0f8a7e', '6 hours left.',
    'Audiobooks you’re listening to and want to hear, with how long they run.',
    'audiobooks listening list hours narrator queue',
    records({ key: 'audiobooks', title: 'Audiobooks', fields: [['n', 'Book'], ['h', 'Hours', 'number', ' h'], ['by', 'Narrator']], toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# audiobooks, % finished', empty: 'Add an audiobook.',
      seed: [{ n: 'Project Hail Mary', h: 16, by: 'Ray Porter' }, { n: 'Born a Crime', h: 9, by: 'Trevor Noah' }] }));

  A('bandstosee', 'fun', 'Bands to See Live', 'mic', '#d93f4c', 'On tour in spring.',
    'Bands and artists you want to see live, with any tour dates you’ve spotted.',
    'bands to see live concerts wish list tour dates artists',
    records({ key: 'bandstosee', title: 'Bands to See Live', fields: [['n', 'Artist'], ['note', 'Tour dates or notes']], toggle: { k: 'done', on: 'Seen', note: 'Seen' }, count: '# artists, % seen', empty: 'Add an artist.',
      seed: [{ n: 'The National', note: 'Spring tour' }, { n: 'Khruangbin', note: '' }] }));

  A('sketchlog', 'fun', 'Sketchbook Log', 'pencil', '#7c5a3a', '21 days drawing in a row.',
    'Log what you drew each day, to keep a drawing habit going.',
    'sketchbook log drawing daily habit practice art',
    records({ key: 'sketchlog', title: 'Sketchbook Log', fields: [['n', 'What I drew'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], sort: { k: 'd', desc: true }, total: { k: 'm', label: '# sketches, $ minutes' }, empty: 'Log a sketch.',
      seed: [{ n: 'Hands', d: D(0), m: 20 }, { n: 'Coffee cup', d: D(-1), m: 15 }, { n: 'The cat asleep', d: D(-2), m: 30 }] }));

  A('moviemarathon', 'fun', 'Movie Marathon', 'film', '#4338ca', '3 films, 7 hours 12 minutes.',
    'Plan a movie marathon in order, with the total running time.',
    'movie marathon plan running time order series binge watch',
    records({ key: 'moviemarathon', title: 'Movie Marathon', fields: [['n', 'Movie'], ['m', 'Minutes', 'number', ' min']], total: { k: 'm', label: '# films, $ minutes in all' }, toggle: { k: 'done', on: 'Watched', note: 'Watched' }, empty: 'Add a movie.',
      seed: [{ n: 'Part one', m: 155 }, { n: 'Part two', m: 166 }, { n: 'Part three', m: 151 }] }));

  A('wheretowatch', 'fun', 'Where to Watch', 'tv', '#2f6fe4', 'It’s on the free one.',
    'Which streaming service has which show, so you stop searching all of them.',
    'where to watch streaming service which app shows movies netflix',
    records({ key: 'wheretowatch', title: 'Where to Watch', fields: [['n', 'Show or movie'], ['s', 'Service']], group: 's', count: '# titles', empty: 'Add a title.',
      seed: [{ n: 'Baking show', s: 'Service A' }, { n: 'Nature documentary', s: 'Service B' }, { n: 'Old sitcom', s: 'Service A' }] }));

  A('gamenightsnacks', 'fun', 'Game Night Snacks', 'shopping-bag', '#ca8a04', 'Nothing greasy near the cards.',
    'Snacks and drinks for game night: easy to eat with one hand, no sticky fingers.',
    'game night snacks food drinks party shopping list',
    checklist({ key: 'gamenightsnacks', title: 'Game Night Snacks', sub: 'One-handed, not sticky.', sections: [
      ['Snacks', ['Popcorn', 'Pretzels', 'Veggies and dip', 'Mini sandwiches', 'Grapes', 'Cookies']],
      ['Drinks and more', ['Drinks', 'Ice', 'Napkins', 'Small bowls']]] }));

  P('holidaycrafts', 'Holiday Crafts', 'scissors', '#d93f4c', 'Paper snowflakes.',
    'Easy holiday crafts to make with kids. Tap for one.',
    'holiday crafts kids christmas easter halloween diy ideas',
    'Tap for an idea.', 'Pick a craft',
    ['Paper snowflakes', 'Pinecone bird feeders', 'Salt dough ornaments', 'Paper chain countdown', 'Handprint cards', 'Painted rocks', 'Paper plate wreath', 'Decorated eggs', 'Popsicle-stick frames', 'Tissue paper lanterns']);

  P('kidcrafts', 'Easy Crafts for Kids', 'palette', '#3f7d3a', 'Toilet roll binoculars.',
    'Crafts made from things around the house. Tap for one.',
    'easy crafts kids recycled materials toilet roll paper plate rainy day',
    'From things around the house.', 'Pick a craft',
    ['Toilet-roll binoculars', 'Paper-plate masks', 'Sock puppets', 'Cardboard box car', 'Leaf rubbings', 'Egg-carton caterpillar', 'Paper bag puppets', 'Bead bracelets', 'Collage from magazines', 'Homemade play dough']);

  A('drawingpad', 'fun', 'Drawing Pad', 'pencil', '#c2417a', 'Doodle with your finger.',
    'A blank page to draw on with your finger, with colours and an eraser. Your drawing is kept.',
    'drawing pad doodle sketch finger paint canvas kids colours',
    {
      css: '#cv{width:100%;height:420px;margin-top:12px;touch-action:none;background:#fff;border-radius:6px;box-shadow:0 0 0 .5px rgba(35,32,27,.2)}.pal{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.pal button{width:40px;height:40px;min-height:0;border-radius:50%;padding:0}.pal .on{outline:3px solid var(--fg);outline-offset:2px}',
      body: '<h1>Drawing Pad</h1><div class="pal" id="pal"></div><canvas id="cv"></canvas><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `const C = ['#23201b', '#d93f4c', '#ea7a24', '#ca8a04', '#3f7d3a', '#2f6fe4', '#6550e8', '#c2417a', '#ffffff'];
let col = C[0], down = false; const cv = $('cv'), x = cv.getContext('2d');
function size() { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; x.scale(d, d); x.lineCap = 'round'; x.lineJoin = 'round'; const img = load('drawingpad', ''); if (img) { const i = new Image(); i.onload = () => x.drawImage(i, 0, 0, r.width, r.height); i.src = img; } }
$('pal').innerHTML = C.map((c) => '<button data-c="' + c + '" style="background:' + c + (c === '#ffffff' ? ';box-shadow:inset 0 0 0 1px #ccc' : '') + '" aria-label="' + (c === '#ffffff' ? 'Eraser' : 'Colour') + '"></button>').join('');
const mark = () => document.querySelectorAll('#pal button').forEach((b) => b.classList.toggle('on', b.dataset.c === col)); mark();
$('pal').onclick = (e) => { if (e.target.dataset.c) { col = e.target.dataset.c; mark(); } };
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.onpointerdown = (e) => { down = true; cv.setPointerCapture(e.pointerId); const [a, b] = pt(e); x.beginPath(); x.moveTo(a, b); x.strokeStyle = col; x.lineWidth = col === '#ffffff' ? 24 : 5; x.lineTo(a + 0.1, b); x.stroke(); };
cv.onpointermove = (e) => { if (!down) return; const [a, b] = pt(e); x.lineTo(a, b); x.stroke(); };
cv.onpointerup = () => { down = false; keep('drawingpad', cv.toDataURL('image/png')); };
$('clr').onclick = () => { if (!confirm('Clear the drawing?')) return; x.clearRect(0, 0, cv.width, cv.height); keep('drawingpad', ''); };
size();`,
    });

  A('pixelart', 'fun', 'Pixel Art', 'layout-grid', '#6550e8', 'A 16 × 16 heart.',
    'Colour in squares on a 16 × 16 grid to make pixel art. Saved as you go.',
    'pixel art grid colour squares drawing 16x16 kids design',
    {
      css: '#g{display:grid;grid-template-columns:repeat(16,1fr);gap:1px;margin-top:12px;background:rgba(35,32,27,.12);padding:1px;aspect-ratio:1;touch-action:none}#g i{background:#fff}.pal{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap}.pal button{width:36px;height:36px;min-height:0;border-radius:6px;padding:0}.pal .on{outline:3px solid var(--fg);outline-offset:2px}',
      body: '<h1>Pixel Art</h1><div class="pal" id="pal"></div><div id="g"></div><button id="clr" style="width:100%;margin-top:10px">Clear</button>',
      js: `const C = ['#23201b', '#ffffff', '#d93f4c', '#ea7a24', '#ca8a04', '#3f7d3a', '#0e7490', '#2f6fe4', '#6550e8', '#c2417a', '#7c5a3a', '#f5d0a9'];
let s = load('pixelart', Array(256).fill('#ffffff')), col = C[2], down = false;
$('pal').innerHTML = C.map((c) => '<button data-c="' + c + '" style="background:' + c + ';box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)" aria-label="Colour"></button>').join('');
const mark = () => document.querySelectorAll('#pal button').forEach((b) => b.classList.toggle('on', b.dataset.c === col)); mark();
$('pal').onclick = (e) => { if (e.target.dataset.c) { col = e.target.dataset.c; mark(); } };
$('g').innerHTML = s.map((c, i) => '<i data-i="' + i + '" style="background:' + c + '"></i>').join('');
const paint = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); if (!el || el.dataset.i == null) return; s[el.dataset.i] = col; el.style.background = col; };
$('g').onpointerdown = (e) => { down = true; $('g').setPointerCapture(e.pointerId); paint(e); };
$('g').onpointermove = (e) => { if (down) paint(e); };
$('g').onpointerup = () => { down = false; keep('pixelart', s); };
$('clr').onclick = () => { if (!confirm('Clear the picture?')) return; s = Array(256).fill('#ffffff'); keep('pixelart', s); document.querySelectorAll('#g i').forEach((el) => (el.style.background = '#ffffff')); };`,
    });

  A('minipiano', 'fun', 'Mini Piano', 'music', '#23201b', 'Play “Twinkle Twinkle”.',
    'A one-octave piano keyboard to tap out tunes, with a couple of easy songs to follow.',
    'mini piano keyboard play notes tune kids music keys',
    {
      css: '.kb{position:relative;height:220px;margin-top:16px;display:flex}.kb .w{flex:1;height:100%;background:#fff;border:1px solid rgba(35,32,27,.25);border-radius:0 0 6px 6px;min-height:0;padding:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;font-weight:600;color:var(--mute)}.kb .b{position:absolute;top:0;width:9%;height:58%;background:var(--fg);border-radius:0 0 4px 4px;min-height:0;padding:0;z-index:2;border:0}.kb .on{filter:brightness(.85)}.song{font-size:15px;margin-top:14px;line-height:1.6}',
      body: '<h1>Mini Piano</h1><div class="kb" id="kb"></div><div class="card song" style="padding:12px 14px"><b>Twinkle Twinkle</b><br>C C G G A A G · F F E E D D C<br><b>Mary Had a Little Lamb</b><br>E D C D E E E · D D D · E G G</div>',
      js: `const W = [['C', 261.6], ['D', 293.7], ['E', 329.6], ['F', 349.2], ['G', 392], ['A', 440], ['B', 493.9], ['C', 523.3]], B = [[0, 277.2], [1, 311.1], [3, 370], [4, 415.3], [5, 466.2]];
let ac; const play = (f) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0.3, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1); o.start(); o.stop(ac.currentTime + 1); } catch {} };
$('kb').innerHTML = W.map(([n, f]) => '<button class="w" data-f="' + f + '">' + n + '</button>').join('') + B.map(([i, f]) => '<button class="b" data-f="' + f + '" style="left:' + ((i + 1) * 12.5 - 4.5) + '%" aria-label="Black key"></button>').join('');
$('kb').onpointerdown = (e) => { const f = e.target.dataset.f; if (!f) return; play(+f); e.target.classList.add('on'); setTimeout(() => e.target.classList.remove('on'), 150); };`,
    });

  A('drumpad', 'fun', 'Drum Pad', 'music', '#d93f4c', 'Boom, tss, clap.',
    'Tap pads for kick, snare, hi-hat and clap sounds, made right on the phone.',
    'drum pad beats kick snare hi hat clap music tap kids rhythm',
    {
      css: '.pads{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.pads button{height:130px;font:600 20px var(--serif);border-radius:8px}.pads button:active{filter:brightness(.85)}.pads [data-d="k"]{background:#23201b;color:#fff}.pads [data-d="s"]{background:#d93f4c;color:#fff}.pads [data-d="h"]{background:#ca8a04;color:#fff}.pads [data-d="c"]{background:#2f6fe4;color:#fff}',
      body: '<h1>Drum Pad</h1><div class="mute">Tap along to a song.</div><div class="pads" id="p"><button data-d="k">Kick</button><button data-d="s">Snare</button><button data-d="h">Hi-hat</button><button data-d="c">Clap</button></div>',
      js: `let ac; const A = () => (ac = ac || new (window.AudioContext || window.webkitAudioContext)());
const noise = (dur, hp, vol) => { const a = A(), n = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = n; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); s.connect(f); f.connect(g); g.connect(a.destination); s.start(); };
const D = { k: () => { const a = A(), o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(150, a.currentTime); o.frequency.exponentialRampToValueAtTime(40, a.currentTime + 0.4); g.gain.setValueAtTime(1, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.4); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.4); },
  s: () => noise(0.2, 1200, 0.6), h: () => noise(0.06, 7000, 0.35), c: () => { noise(0.08, 1500, 0.5); setTimeout(() => noise(0.12, 1500, 0.5), 25); } };
$('p').onpointerdown = (e) => { const d = e.target.dataset.d; if (d) try { D[d](); } catch {} };`,
    });

  A('chordprogressions', 'fun', 'Chord Progressions', 'music', '#0e7490', 'I–V–vi–IV: a thousand pop songs.',
    'Common chord progressions in easy keys, for writing or jamming.',
    'chord progressions common pop songs keys guitar piano songwriting',
    ref({ title: 'Chord Progressions', sub: 'Shown in C and G.', sections: [
      ['Progressions', [['I–V–vi–IV (pop)', 'C G Am F · G D Em C'], ['I–IV–V (rock, blues)', 'C F G · G C D'], ['vi–IV–I–V', 'Am F C G · Em C G D'], ['I–vi–IV–V (50s)', 'C Am F G · G Em C D'], ['ii–V–I (jazz)', 'Dm G C · Am D G'], ['12-bar blues', 'I I I I · IV IV I I · V IV I V']]]] }));

  A('starsigns', 'fun', 'Star Signs', 'star', '#6550e8', 'Born Dec 19? Sagittarius.',
    'The dates of each star sign. Just for fun.',
    'star signs zodiac dates horoscope sign birthday astrology',
    ref({ title: 'Star Signs', sub: 'Just for fun.', sections: [
      ['Signs', [['Aries', 'Mar 21 – Apr 19'], ['Taurus', 'Apr 20 – May 20'], ['Gemini', 'May 21 – Jun 20'], ['Cancer', 'Jun 21 – Jul 22'], ['Leo', 'Jul 23 – Aug 22'], ['Virgo', 'Aug 23 – Sep 22'], ['Libra', 'Sep 23 – Oct 22'], ['Scorpio', 'Oct 23 – Nov 21'], ['Sagittarius', 'Nov 22 – Dec 21'], ['Capricorn', 'Dec 22 – Jan 19'], ['Aquarius', 'Jan 20 – Feb 18'], ['Pisces', 'Feb 19 – Mar 20']]]] }));

  A('birthstones', 'fun', 'Birthstones and Flowers', 'sparkles', '#c2417a', 'December: turquoise and holly.',
    'The birthstone and birth flower for each month, handy for gifts.',
    'birthstones birth flowers month gift jewelry list',
    ref({ title: 'Birthstones and Flowers', sub: 'Stone · flower.', sections: [
      ['Months', [['January', 'Garnet · carnation'], ['February', 'Amethyst · violet'], ['March', 'Aquamarine · daffodil'], ['April', 'Diamond · daisy'], ['May', 'Emerald · lily of the valley'], ['June', 'Pearl · rose'], ['July', 'Ruby · larkspur'], ['August', 'Peridot · gladiolus'], ['September', 'Sapphire · aster'], ['October', 'Opal · marigold'], ['November', 'Topaz · chrysanthemum'], ['December', 'Turquoise · narcissus or holly']]]] }));

  A('chinesezodiac', 'fun', 'Chinese Zodiac', 'calendar', '#d93f4c', '2027: Year of the Goat.',
    'The animal for each year of the Chinese zodiac. The year starts at Lunar New Year, in late January or February.',
    'chinese zodiac animal year lunar new year rat ox tiger dragon',
    ref({ title: 'Chinese Zodiac', sub: 'Years from Lunar New Year.', sections: [
      ['Animals', [['Rat', '1996, 2008, 2020, 2032'], ['Ox', '1997, 2009, 2021, 2033'], ['Tiger', '1998, 2010, 2022'], ['Rabbit', '1999, 2011, 2023'], ['Dragon', '2000, 2012, 2024'], ['Snake', '2001, 2013, 2025'], ['Horse', '2002, 2014, 2026'], ['Goat', '2003, 2015, 2027'], ['Monkey', '2004, 2016, 2028'], ['Rooster', '2005, 2017, 2029'], ['Dog', '2006, 2018, 2030'], ['Pig', '2007, 2019, 2031']]]] }));

  A('sportsrules', 'fun', 'Sports Basics', 'trophy', '#3f7d3a', 'Touchdown: 6 points.',
    'Scoring basics for popular sports, for anyone watching a game for the first time.',
    'sports rules basics scoring football basketball baseball soccer hockey how',
    ref({ title: 'Sports Basics', sub: 'The scoring, simply.', sections: [
      ['American football', [['Touchdown', '6, then a kick (1) or play (2)'], ['Field goal', '3'], ['Safety', '2'], ['Downs', '4 tries to go 10 yards']]],
      ['Basketball', [['Shot', '2, or 3 from behind the arc'], ['Free throw', '1']]],
      ['Baseball', [['Run', 'Round all bases: 1'], ['Outs', '3 per side per inning, 9 innings']]],
      ['Soccer and hockey', [['Goal', '1'], ['Offside', 'Can’t be past the last defender before the ball']]]] }));

  return list;
}
