// Shelf, part fifty-two: fun and games (logs, lists and collections).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf52(doc) {
  const { list, L } = kit(doc, 'fun');
  // Something you tried and rated.
  const tried = (k, n, i, c, b, a, what, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['r', 'Rating', 'stars'], ['note', 'Notes']], { sort: { k: 'r', desc: true }, right: 'r', count: '# tried', seed: seed || [] });
  // A plain to-watch or ideas list with a done toggle.
  const todo = (k, n, i, c, b, a, what, on, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['note', 'Notes']], { toggle: { k: 'done', on, note: on }, count: '# on the list, % ' + on.toLowerCase(), seed: seed || [] });

  tried('teas', 'Teas Tried', 'coffee', Z.g, 'Favourite: jasmine pearls.', 'Teas you’ve tried, rated, with notes on how to brew them.', 'Tea', [{ n: 'Jasmine pearls', r: 5, note: '80°C, 3 min' }]);
  tried('hotsauces', 'Hot Sauces Tried', 'flame', Z.r, '23 sauces, 4 too hot.', 'Hot sauces you’ve tasted, rated for flavour, with heat notes.', 'Sauce', [{ n: 'Green habanero', r: 4, note: 'Hot, citrusy' }]);
  tried('cheeses', 'Cheeses Tried', 'layout-grid', Z.y, 'Top: aged Comté.', 'Cheeses you’ve tasted and what you thought.', 'Cheese', [{ n: 'Aged Comté', r: 5, note: 'Nutty, crystals' }]);
  tried('whiskey', 'Whiskey Notes', 'droplet', Z.am, '14 tasted, best: a 12-year Speyside.', 'Whiskies and bourbons you’ve tried, with tasting notes.', 'Whiskey', [{ n: '12-year Speyside', r: 5, note: 'Honey, apple' }]);
  tried('cocktailsmade', 'Cocktails I’ve Made', 'droplet', Z.p, 'Nailed the whiskey sour.', 'Cocktails you’ve mixed at home, rated, with your tweaks.', 'Cocktail', [{ n: 'Whiskey sour', r: 4, note: 'Egg white, extra lemon' }]);
  tried('manga', 'Manga', 'book-open', Z.k, 'Reading volume 7.', 'Manga series you’re reading or have finished.', 'Series', []);
  tried('rollercoasters', 'Roller Coasters', 'zap', Z.r, '31 coasters ridden.', 'Every roller coaster you’ve ridden, where, and how good it was.', 'Coaster and park', [{ n: 'The big wooden one', r: 4, note: 'Rough but fun' }]);
  tried('ballparks', 'Ballparks Visited', 'trophy', Z.b, '9 of 30 MLB parks.', 'Stadiums and ballparks you’ve been to, and the best things about each.', 'Stadium', []);

  todo('videostowatch', 'Videos to Watch', 'tv', Z.r, '12 saved for the weekend.', 'Videos and talks people sent you, to watch later.', 'Video', 'Watched');
  todo('documentaries', 'Documentaries to Watch', 'film', Z.te, 'Nature series next.', 'Documentaries you want to see.', 'Documentary', 'Watched', [{ n: 'A big nature series', note: '' }]);
  todo('anime', 'Anime to Watch', 'tv', Z.v, '3 series on the list.', 'Anime series and films to watch, and ones you’ve finished.', 'Title', 'Watched');
  todo('postideas', 'Post Ideas', 'pencil', Z.o, '8 ideas for the blog.', 'Ideas for blog posts, videos or social posts.', 'Idea', 'Posted');
  todo('storyideas', 'Story Ideas', 'notebook-pen', Z.i, 'A lighthouse keeper who…', 'Ideas for stories, books or scripts, before they slip away.', 'Idea', 'Written');
  todo('inventions', 'Invention Ideas', 'lightbulb', Z.y, 'Self-folding laundry basket.', 'Things you wish existed. Who knows?', 'Invention', 'Made it');
  todo('songideas', 'Song Ideas', 'music', Z.p, 'A chorus about Sunday mornings.', 'Lyrics, titles and melodies to work on.', 'Idea', 'Finished');
  todo('beforeiturn', 'Before I Turn…', 'target', Z.g, '27 of 40 done.', 'A list of things to do before your next big birthday.', 'Thing to do', 'Done', [{ n: 'Run a half marathon', note: '' }, { n: 'Visit Japan', note: '' }]);

  L('showerthoughts', 'Shower Thoughts', 'lightbulb', Z.b, '“Who named the colour orange first?”', 'Odd little thoughts worth keeping.',
    [['n', 'Thought'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, count: '# thoughts', seed: [{ n: 'Is a fridge light ever really off?', d: D(-2) }] });
  L('movielines', 'Favourite Movie Lines', 'film', Z.k, '“Here’s looking at you, kid.”', 'Film and TV quotes you love.',
    [['n', 'Line'], ['w', 'From']], { count: '# lines', seed: [] });
  L('newwords', 'New Words', 'book-open', Z.br, 'Petrichor: the smell after rain.', 'Words you’ve learned and want to remember.',
    [['n', 'Word'], ['m', 'Meaning']], { sort: { k: 'n' }, count: '# words', seed: [{ n: 'Petrichor', m: 'The smell of rain on dry ground' }] });
  L('languagepractice', 'Language Practice', 'languages', Z.te, '18 minutes of Spanish today.', 'Minutes spent practising a language, and what you did.',
    [['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min'], ['w', 'What I did']], { sort: { k: 'd', desc: true }, right: 'm', total: { k: 'm', label: '# sessions' }, seed: [{ d: D(-1), m: 15, w: 'App lesson' }] });
  L('fantasyleague', 'Fantasy League', 'trophy', Z.g, '6–3, second place.', 'Your weekly fantasy matchups and results.',
    [['w', 'Week', 'number'], ['o', 'Opponent'], ['s', 'Score, e.g. 112–98'], ['r', 'Result']], { sort: { k: 'w', desc: true }, count: '# weeks', seed: [] });
  L('chessgames', 'Chess Games', 'layout-grid', Z.k, '14 wins, 9 losses.', 'Chess games you’ve played, the opening and the result.',
    [['o', 'Opponent'], ['d', 'Date', 'date'], ['op', 'Opening'], ['r', 'Result (win, loss, draw)']], { sort: { k: 'd', desc: true }, count: '# games', seed: [] });
  L('cubetimes', 'Cube Solve Times', 'layout-grid', Z.o, 'Best: 48 seconds.', 'Your puzzle cube solve times, to see yourself get faster.',
    [['d', 'Date', 'date'], ['s', 'Seconds', 'number', ' s']], { sort: { k: 's' }, right: 's', count: '# solves', seed: [] });
  L('minigolf', 'Mini Golf Scores', 'flag', Z.g, 'Best round: 38.', 'Mini golf rounds, courses and who won.',
    [['c', 'Course'], ['d', 'Date', 'date'], ['s', 'My score', 'number'], ['w', 'Winner']], { sort: { k: 'd', desc: true }, right: 's', count: '# rounds', seed: [] });
  L('pubquiz', 'Pub Quiz Scores', 'trophy', Z.y, '3 wins this season.', 'Trivia night results for your team.',
    [['d', 'Date', 'date'], ['s', 'Score'], ['p', 'Place', 'number']], { sort: { k: 'd', desc: true }, right: 'p', count: '# quizzes', seed: [] });
  L('highscores', 'High Scores', 'gamepad-2', Z.v, 'Pinball: 2.4 million.', 'Your best scores in arcade, video and board games.',
    [['n', 'Game'], ['s', 'Best score', 'number'], ['d', 'Date', 'date']], { sort: { k: 'n' }, right: 's', count: '# games', seed: [] });
  L('famouspeople', 'Famous People Met', 'star', Z.p, 'Met a chef at the airport.', 'Celebrities and well-known people you’ve met.',
    [['n', 'Who'], ['w', 'Where'], ['d', 'When', 'date']], { sort: { k: 'd', desc: true }, count: '# people', seed: [] });
  L('autographs', 'Autographs', 'pencil', Z.br, 'Signed baseball, 1998.', 'Autographs in your collection.',
    [['n', 'Who'], ['w', 'On what'], ['d', 'Got it', 'date']], { sort: { k: 'n' }, count: '# autographs', seed: [] });
  L('woodworking', 'Woodworking Projects', 'hammer', Z.am, 'Bookshelf: sanding stage.', 'Woodworking projects, materials and progress.',
    [['n', 'Project'], ['s', 'Stage'], ['a', 'Materials cost', 'money']], { right: 'a', toggle: { k: 'done', on: 'Finished', note: 'Finished' }, total: { k: 'a', label: '# projects, $ in wood' }, seed: [{ n: 'Bookshelf', s: 'Sanding', a: 85 }] });
  L('knittingprojects', 'Knitting Projects', 'scissors', Z.p, 'Scarf for Dad, 60% done.', 'Knitting and crochet projects, yarn used and progress.',
    [['n', 'Project'], ['y', 'Yarn'], ['s', 'Progress']], { toggle: { k: 'done', on: 'Finished', note: 'Finished' }, count: '# projects, % finished', seed: [{ n: 'Scarf for Dad', y: 'Grey merino', s: 'Halfway' }] });
  L('modelkits', 'Model Kits', 'wrench', Z.k, '3 built, 2 in boxes.', 'Model kits to build and ones you’ve finished.',
    [['n', 'Kit'], ['s', 'Scale'], ['note', 'Paints needed']], { toggle: { k: 'done', on: 'Built', note: 'Built' }, count: '# kits, % built', seed: [] });
  L('artmade', 'Art I’ve Made', 'palette', Z.v, '22 pieces this year.', 'Paintings, drawings and crafts you’ve made, with the medium and date.',
    [['n', 'Title'], ['m', 'Medium'], ['d', 'Finished', 'date']], { sort: { k: 'd', desc: true }, count: '# pieces', seed: [] });
  L('filmrolls', 'Film Rolls', 'camera', Z.am, 'Roll 12: at the lab.', 'Film rolls shot: stock, camera, where they are.',
    [['n', 'Roll'], ['f', 'Film stock'], ['s', 'Status, e.g. At the lab']], { toggle: { k: 'done', on: 'Scanned', note: 'Scanned' }, count: '# rolls', seed: [] });
  L('hobbytime', 'Hobby Time', 'clock', Z.te, '6 hours of guitar this month.', 'Time you spend on your hobbies, to make sure you make time for them.',
    [['h', 'Hobby'], ['d', 'Date', 'date'], ['m', 'Minutes', 'number', ' min']], { sort: { k: 'd', desc: true }, right: 'm', group: 'h', total: { k: 'm', label: '# sessions' }, seed: [] });

  return list;
}
