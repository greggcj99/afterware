// Shelf, part fifty: fun and games (how to play: cards, dice, board, party and sports).
import { kit, Z } from './kit2.js';

export function shelf50(doc) {
  const { list, G } = kit(doc, 'fun');
  // A rules card: players, goal, setup, how to play, scoring.
  const rules = (k, n, i, c, b, a, players, goal, setup, play, score) =>
    G(k, n, i, c, b, a, players, [['Goal', [['Win by', goal]]], ['Set up', setup], ['How to play', play]].concat(score ? [['Scoring', score]] : []));

  rules('spades', 'Spades', 'layout-grid', Z.k, 'Spades are always trumps.', 'How to play Spades, the partnership trick-taking card game.', '4 players in 2 teams, standard deck.',
    'First team to 500 points.', [['Deal', '13 cards each'], ['Bid', 'Each player bids how many tricks they’ll win; partners add bids']],
    [['Lead', 'Left of dealer leads any card except spades (until spades are broken)'], ['Follow suit', 'If you can; otherwise play anything'], ['Win the trick', 'Highest spade, or highest card of the suit led'], ['Nil', 'Bid zero tricks for a bonus']],
    [['Make your bid', '10 points per trick bid, 1 per extra trick (bag)'], ['Miss your bid', 'Minus 10 per trick bid'], ['10 bags', 'Minus 100'], ['Nil', '+100 or −100']]);
  rules('hearts', 'Hearts', 'heart', Z.r, 'Avoid hearts and the queen of spades.', 'How to play Hearts, where the lowest score wins.', '4 players, standard deck.',
    'Lowest score when someone reaches 100.', [['Deal', '13 cards each'], ['Pass', '3 cards: left, right, across, then no pass']],
    [['Start', 'Holder of the 2 of clubs leads it'], ['Follow suit', 'If you can'], ['Hearts', 'Can’t lead hearts until one is played'], ['Trick', 'Highest card of the suit led takes it']],
    [['Each heart', '1 point'], ['Queen of spades', '13 points'], ['Shoot the moon', 'Take all 26: everyone else gets 26']]);
  rules('rummy', 'Rummy', 'layout-grid', Z.b, 'Make sets and runs.', 'How to play basic Rummy.', '2 to 6 players, standard deck.',
    'Get rid of all your cards in sets and runs.', [['Deal', '10 cards each for 2 players, 7 for 3 to 4, 6 for 5 to 6'], ['Pile', 'Rest face down; turn one up for the discard pile']],
    [['Draw', 'From the deck or the discard pile'], ['Meld', 'Lay down sets (3 of a kind) or runs (3+ in a row, same suit)'], ['Lay off', 'Add cards to any melds on the table'], ['Discard', 'End your turn with one discard']],
    [['Winner scores', 'Value of cards left in others’ hands: face cards 10, aces 1']]);
  rules('ginrummy', 'Gin Rummy', 'layout-grid', Z.g, 'Knock with 10 or less.', 'How to play Gin Rummy for two.', '2 players, standard deck.',
    'First to 100 points.', [['Deal', '10 cards each'], ['Start', 'Turn one card up to start the discard pile']],
    [['Draw and discard', 'Each turn, draw one, discard one'], ['Melds', 'Sets and runs in your hand'], ['Knock', 'End the hand when your unmatched cards total 10 or less'], ['Gin', 'All cards in melds']],
    [['Knock', 'Difference in unmatched points'], ['Gin', '25 bonus plus the difference'], ['Undercut', 'If the other player has less: they get 25 plus the difference']]);
  rules('euchre', 'Euchre', 'layout-grid', Z.i, 'Jack of trumps is the top card.', 'How to play Euchre.', '4 players in 2 teams, 24 cards (9 to ace).',
    'First team to 10 points.', [['Deal', '5 cards each, turn up one card'], ['Trumps', 'Players decide whether the turned-up suit is trumps']],
    [['Top cards', 'Jack of trumps (right bower), then the other jack of the same colour (left bower)'], ['Play', 'Follow suit; highest trump or highest of suit led wins'], ['Alone', 'The caller can play without their partner']],
    [['Makers take 3 or 4', '1 point'], ['Makers take all 5', '2 points'], ['Makers fail', 'Other team gets 2'], ['Alone, all 5', '4 points']]);
  rules('spoons', 'Spoons', 'utensils', Z.o, 'Four of a kind? Grab a spoon!', 'How to play Spoons, the fast grabbing card game.', '3 or more players, a deck and one fewer spoon than players.',
    'Don’t be left without a spoon.', [['Spoons', 'In the middle, one fewer than players'], ['Deal', '4 cards each']],
    [['Pass', 'Dealer draws, passes a card left; everyone passes at the same time'], ['Four of a kind', 'Quietly take a spoon'], ['Everyone', 'Grabs a spoon as soon as they see one go'], ['No spoon', 'Gets a letter: S, P, O, O, N']],
    [['Spell SPOON', 'You’re out']]);
  rules('solitaire', 'Solitaire', 'layout-grid', Z.te, 'Build up from ace to king.', 'How to play Klondike, the classic solitaire.', '1 player, standard deck.',
    'Move all cards to four piles, ace to king by suit.', [['Tableau', '7 piles: 1 to 7 cards, top card face up'], ['Stock', 'The rest face down']],
    [['Tableau', 'Build down, alternating colours'], ['Foundations', 'Build up by suit from ace'], ['Empty pile', 'Only a king can go there'], ['Stock', 'Turn 1 (or 3) at a time']]);
  rules('blackjack', 'Blackjack', 'dice-5', Z.k, 'Get to 21 without going over.', 'How to play Blackjack at home.', '1 dealer plus players, one or more decks.',
    'Beat the dealer without going over 21.', [['Values', 'Number cards face value, faces 10, ace 1 or 11'], ['Deal', '2 cards each, one dealer card face down']],
    [['Hit', 'Take another card'], ['Stand', 'Keep what you have'], ['Double', 'Double your bet, take one card'], ['Split', 'Two of a kind can be split into two hands'], ['Dealer', 'Hits until 17 or more']],
    [['Blackjack', 'Ace and a 10-value card pays 3 to 2'], ['Bust', 'Over 21 loses']]);
  rules('bridgebasics', 'Bridge Basics', 'layout-grid', Z.b, 'Bid, then make your contract.', 'The basics of contract bridge.', '4 players in 2 partnerships, standard deck.',
    'Win the tricks you bid (your contract).', [['Deal', '13 cards each'], ['Points', 'Ace 4, king 3, queen 2, jack 1; 12+ to open']],
    [['Auction', 'Bid a number of tricks over 6 and a suit or no trumps'], ['Declarer', 'Wins the auction; partner’s hand (dummy) is laid face up'], ['Play', 'Follow suit; highest card or trump wins']],
    [['Make the contract', 'Points by suit: minors 20, majors 30, no trumps 40 then 30'], ['Fail', 'Opponents score']]);
  rules('canasta', 'Canasta', 'layout-grid', Z.r, 'A canasta is 7 of a kind.', 'How to play basic Canasta.', '4 players in 2 teams, 2 decks plus 4 jokers.',
    'First team to 5,000 points.', [['Deal', '11 cards each'], ['Wild', 'Jokers and 2s'], ['Red 3s', 'Put down for bonus points']],
    [['Turn', 'Draw 2 from stock or take the whole discard pile (with a match)'], ['Meld', '3+ of the same rank'], ['Canasta', '7 of a kind; needed to go out'], ['Discard', 'One card to end your turn']],
    [['Natural canasta', '500'], ['Mixed canasta', '300'], ['Going out', '100']]);
  rules('president', 'President', 'trophy', Z.y, 'First out becomes President.', 'How to play President (also called Scum or Asshole).', '4 to 8 players, standard deck.',
    'Get rid of your cards first.', [['Deal', 'All cards out'], ['Order', '3 lowest, 2 highest']],
    [['Lead', 'Play a single, pair or triple'], ['Beat it', 'Play the same number of higher cards, or pass'], ['Clear', 'When everyone passes, last player leads again'], ['Next round', 'Lowest finisher gives best cards to the President']]);
  rules('slapjack', 'Slapjack', 'layout-grid', Z.o, 'Jack? Slap it!', 'How to play Slapjack, a fast game for kids.', '2 to 8 players, standard deck.',
    'Win all the cards.', [['Deal', 'All cards face down to players']],
    [['Turn', 'Flip your top card onto the middle pile'], ['Jack', 'First to slap the pile takes it'], ['Wrong slap', 'Give a card to the player who played'], ['Out', 'Run out of cards and you can slap back in once']]);
  rules('kingscorner', 'Kings in the Corner', 'layout-grid', Z.g, 'Kings go in the corners.', 'How to play Kings in the Corner.', '2 to 4 players, standard deck.',
    'Get rid of your cards first.', [['Deal', '7 cards each'], ['Layout', '4 cards face up around the deck']],
    [['Draw', 'One card at the start of your turn'], ['Build', 'Down in alternating colours'], ['Kings', 'Go in the corners'], ['Move piles', 'Whole piles can move onto others']]);
  rules('speed', 'Speed', 'zap', Z.r, 'No turns. Just go!', 'How to play Speed, the fast two-player card game.', '2 players, standard deck.',
    'Empty your cards first.', [['Deal', '5 cards in hand, 15 in a draw pile each, 2 face down in the middle, 2 side piles of 5']],
    [['Start', 'Flip the middle cards together'], ['Play', 'Put cards one higher or lower on either middle pile, as fast as you can'], ['Stuck', 'Both flip from the side piles'], ['Refill', 'Keep 5 in your hand']]);
  rules('cheat', 'Cheat', 'smile', Z.v, '“Three kings.” Liar?', 'How to play Cheat (also called I Doubt It).', '3 or more players, standard deck.',
    'Get rid of your cards first.', [['Deal', 'All cards out']],
    [['Play', 'Put 1 to 4 cards face down, saying the next rank: aces, then 2s…'], ['Bluff', 'You can lie about what you played'], ['Call', 'Anyone can say “Cheat!”'], ['If lying', 'Liar takes the pile; if not, the caller does']]);
  rules('snap', 'Snap', 'layout-grid', Z.y, 'Two the same? Snap!', 'How to play Snap with young kids.', '2 or more players, standard deck.',
    'Win all the cards.', [['Deal', 'All cards face down']],
    [['Turn', 'Turn your top card face up onto your own pile'], ['Match', 'Two top cards the same rank: shout “Snap!”'], ['Winner', 'Takes both piles'], ['Mistake', 'Wrong call gives your pile away']]);
  rules('yacht', 'Yacht', 'dice-5', Z.b, 'Five of a kind: 50 points.', 'How to play Yacht, the classic five-dice scoring game.', '1 or more players, 5 dice, paper.',
    'Highest total after filling every category.', [['Score sheet', 'Ones to sixes, full house, four of a kind, straights, yacht, choice']],
    [['Turn', 'Roll all 5, keep any, re-roll the rest, twice more'], ['Score', 'Put the result in an empty category'], ['Zero', 'If nothing fits, score 0 somewhere']],
    [['Ones to sixes', 'Sum of that number'], ['Full house', 'Sum of all dice'], ['Four of a kind', 'Sum of those 4'], ['Straights', 'Small 15, big 30'], ['Yacht', '50']]);
  rules('bunco', 'Bunco', 'dice-5', Z.p, 'Three of the round number: Bunco!', 'How to play Bunco, the social dice game.', '12 players at 3 tables, 3 dice per table.',
    'Most wins and buncos after 6 rounds.', [['Tables', 'Teams of 2 at each table'], ['Round', 'Round 1 is ones, round 2 twos…']],
    [['Roll', 'Roll 3 dice; keep rolling while you score'], ['Points', '1 per die matching the round number'], ['Bunco', 'All 3 match the round: 21 points'], ['End', 'Head table reaches 21; winners move up']]);
  rules('liarsdice', 'Liar’s Dice', 'dice-5', Z.k, '“Four fives.” Call or raise.', 'How to play Liar’s Dice.', '2 to 6 players, 5 dice and a cup each.',
    'Be the last with dice.', [['Start', 'Everyone shakes and peeks at their own dice']],
    [['Bid', 'Guess how many of a face are under all cups, e.g. “four fives”'], ['Next player', 'Raise the bid or call “liar”'], ['Reveal', 'If the bid was right, the caller loses a die; if not, the bidder does'], ['Ones', 'Often wild']]);
  rules('shutthebox', 'Shut the Box', 'dice-5', Z.br, 'Roll 8? Shut 5 and 3.', 'How to play Shut the Box (paper version works too).', '1 or more players, 2 dice, tiles 1 to 9.',
    'Shut every tile, or have the lowest leftover.', [['Board', 'Tiles 1 to 9 open (or write them down)']],
    [['Roll', 'Roll 2 dice'], ['Shut', 'Close tiles that add to the roll'], ['One die', 'When 7, 8 and 9 are shut'], ['Stuck', 'Can’t make the total: your turn ends']],
    [['Score', 'Add up open tiles; lowest wins']]);
  rules('mancala', 'Mancala', 'layout-grid', Z.am, 'Last seed in your store? Go again.', 'How to play Mancala (Kalah).', '2 players, board with 12 pits and 2 stores, 48 stones.',
    'Most stones in your store.', [['Board', '4 stones in each small pit']],
    [['Turn', 'Pick up all stones from one of your pits, drop one in each pit anticlockwise'], ['Store', 'Drop in your store, not the other player’s'], ['Free turn', 'Last stone in your store'], ['Capture', 'Last stone in your empty pit takes the stones opposite']]);
  rules('backgammon', 'Backgammon', 'dice-5', Z.r, 'Bring all 15 home, then bear off.', 'The basics of backgammon.', '2 players, board, 15 checkers each, 2 dice.',
    'Bear off all your checkers first.', [['Setup', 'Standard starting position (2, 5, 3, 5)']],
    [['Move', 'Move checkers by each die'], ['Doubles', 'Play the number 4 times'], ['Blots', 'A single checker can be hit and sent to the bar'], ['Bar', 'Must re-enter before other moves'], ['Bear off', 'Once all are in your home board']]);
  rules('dominoes', 'Dominoes', 'layout-grid', Z.k, 'Match the ends.', 'How to play basic block dominoes.', '2 to 4 players, double-six set.',
    'Play all your tiles first.', [['Draw', '7 tiles each for 2 players, 5 for 3 to 4']],
    [['Start', 'Highest double goes first'], ['Play', 'Match a number on either open end'], ['Can’t play', 'Pass (or draw in the draw game)'], ['Blocked', 'Lowest pip count wins']]);
  rules('gobasics', 'Go Basics', 'layout-grid', Z.k, 'Surround more space than your opponent.', 'The basic rules of Go.', '2 players, 9×9 board to start, black and white stones.',
    'Surround more territory.', [['Board', 'Start small: 9×9']],
    [['Place', 'Black first; one stone per turn on an intersection'], ['Liberties', 'Empty points next to a stone or group'], ['Capture', 'Remove groups with no liberties'], ['Ko', 'No move may repeat the last board position'], ['End', 'Both pass']],
    [['Score', 'Territory plus captures']]);
  rules('chinesecheckers', 'Chinese Checkers', 'layout-grid', Z.g, 'Hop all the way across.', 'How to play Chinese checkers.', '2, 3, 4 or 6 players, star board.',
    'Move all your marbles into the opposite point.', [['Start', '10 marbles in your point']],
    [['Step', 'Move one hole in any direction'], ['Hop', 'Jump over any marble into an empty hole'], ['Chain', 'Keep hopping in one turn'], ['No captures', 'Nothing is removed']]);
  rules('reversi', 'Reversi', 'layout-grid', Z.k, 'Flank to flip.', 'How to play Reversi.', '2 players, 8×8 board, two-colour discs.',
    'Most discs of your colour at the end.', [['Start', '4 discs in the centre, crossways']],
    [['Place', 'Put a disc so it flanks a line of the other colour'], ['Flip', 'All flanked discs turn to your colour'], ['Must flip', 'If you can’t, you pass'], ['End', 'Board full or no moves left']]);
  rules('mafia', 'Mafia', 'users', Z.r, 'Night falls. Mafia, open your eyes.', 'How to play Mafia (also called Werewolf), the party game of bluffing.', '7 or more players, a narrator.',
    'Town finds the Mafia, or Mafia outnumbers town.', [['Roles', 'Secretly: about 1 Mafia per 4 players, a doctor, a detective, townsfolk']],
    [['Night', 'Everyone closes eyes; Mafia pick someone; doctor saves one; detective checks one'], ['Day', 'Narrator says who was out; everyone argues'], ['Vote', 'Majority vote removes a suspect'], ['Repeat', 'Until one side wins']]);
  rules('fishbowl', 'Fishbowl', 'users', Z.o, 'Same words, three rounds.', 'How to play Fishbowl (also called Celebrity).', '6 or more players in 2 teams, paper, a bowl.',
    'Most words guessed over 3 rounds.', [['Words', 'Everyone writes 3 to 5 names or words on slips']],
    [['Round 1', 'Describe with any words but the word itself'], ['Round 2', 'One word only'], ['Round 3', 'Act it out, no words'], ['Turns', '1 minute each, teams alternate']]);
  rules('sardines', 'Sardines', 'house', Z.v, 'Hide and seek, backwards.', 'How to play Sardines.', '4 or more players.',
    'Don’t be the last seeker.', [['Start', 'One person hides; everyone else counts']],
    [['Seek', 'Everyone looks separately'], ['Found them?', 'Quietly squeeze into the hiding spot'], ['End', 'Last one to find them hides next']]);
  G('kidsgames', 'Outdoor Kids’ Games', 'sun', Z.g, 'Red light, green light!', 'Classic outdoor games with no equipment.',
    'All you need is space.', [['Games', [['Tag', 'One person is “it” and chases'], ['Freeze tag', 'Tagged players freeze until freed'], ['Red light, green light', 'Move on green, freeze on red'], ['Capture the flag', 'Steal the other team’s flag'], ['Hide and seek', 'Count, then seek'], ['What’s the time, Mr Wolf?', 'Step closer each time; run at “dinner time!”'], ['Simon says', 'Only do it if Simon says'], ['Duck, duck, goose', 'Circle chase game']]]]);
  rules('volleyball', 'Volleyball Rules', 'trophy', Z.y, 'Three touches to get it over.', 'The basic rules of volleyball.', '6 a side indoors, 2 to 4 on the beach.',
    'First to 25 points (win by 2); best of 5 sets.', [['Rotate', 'Clockwise each time you win back the serve']],
    [['Serve', 'From behind the end line'], ['Touches', 'Up to 3 per side, not twice in a row by one player'], ['Faults', 'Ball out, net touch, catching'], ['Rally scoring', 'A point every rally']]);
  rules('racketsports', 'Racket Sports Rules', 'trophy', Z.g, 'Pickleball: games to 11.', 'Quick scoring rules for tennis, pickleball, badminton and table tennis.', 'Singles or doubles.',
    'Win the points, games and sets.', [['Tennis', 'Points: 15, 30, 40, game; 6 games a set (win by 2)'], ['Pickleball', 'To 11, win by 2; only the serving side scores'], ['Badminton', 'To 21, win by 2, rally scoring'], ['Table tennis', 'To 11, win by 2; serve changes every 2 points']],
    [['Serve', 'Diagonal in tennis, pickleball and badminton'], ['Pickleball kitchen', 'No volleys in the zone by the net'], ['Lets', 'A serve that clips the net and lands in is replayed (tennis)']]);
  G('golfetiquette', 'Golf Etiquette', 'flag', Z.g, 'Furthest from the hole plays first.', 'Basic golf manners and pace of play.',
    'Keep up with the group in front.', [['On the course', [['Order', 'Furthest from the hole plays first'], ['Quiet', 'Stay still and silent when others swing'], ['Fore!', 'Shout it if your ball heads at someone'], ['Divots', 'Replace or fill them'], ['Bunkers', 'Rake after'], ['Greens', 'Repair ball marks; don’t step on others’ putting line']]],
      ['Pace', [['Be ready', 'When it’s your turn'], ['Lost ball', 'Look for 3 minutes max'], ['Let faster groups play through', '']]]]);
  rules('cricketbasics', 'Cricket Basics', 'trophy', Z.br, 'Six runs if it clears the boundary.', 'The basics of cricket for new fans.', '11 players a side.',
    'Score more runs than the other team.', [['Teams', 'One bats, one bowls and fields']],
    [['Over', '6 balls from one bowler'], ['Runs', 'Batters run between wickets'], ['Boundary', '4 if it bounces over, 6 if it clears it'], ['Out', 'Bowled, caught, run out, LBW, stumped'], ['Innings', 'Ends when 10 are out or overs run out']]);
  rules('twentyq', '20 Questions', 'message-circle', Z.te, 'Is it bigger than a breadbox?', 'How to play 20 Questions.', '2 or more players.',
    'Guess the thing in 20 yes-or-no questions.', [['Start', 'One person thinks of a person, place or thing']],
    [['Ask', 'Others ask yes-or-no questions'], ['Count', 'Up to 20'], ['Guess', 'A guess counts as a question'], ['Win', 'Guesser who gets it thinks next; if nobody does, the thinker wins']]);
  rules('sprouts', 'Sprouts', 'pencil', Z.p, 'A pencil game with dots and lines.', 'How to play Sprouts, a pencil-and-paper game.', '2 players, paper, pen.',
    'Make the last move.', [['Start', '3 dots on paper']],
    [['Move', 'Draw a line between two dots (or a loop to the same dot), then add a new dot on it'], ['Rules', 'Lines can’t cross; a dot can have at most 3 lines'], ['End', 'Player who can’t move loses']]);

  return list;
}
