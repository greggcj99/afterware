// Shelf, part forty-three: money (lists and logs).
import { kit, Z } from './kit2.js';
import { D } from './kit.js';

export function shelf43(doc) {
  const { list, L } = kit(doc, 'money');
  // A dated money log with a running total.
  const spend = (k, n, i, c, b, a, what, extra, seed) =>
    L(k, n, i, c, b, a, [['n', what], ['d', 'Date', 'date'], ['a', 'Amount', 'money'], ...(extra || [])], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# entries, $ in all' }, seed: seed || [] });

  spend('bankfees', 'Bank Fees', 'receipt', Z.r, '$47 in fees this year.', 'Every fee your bank charges, so you can ask for refunds or switch banks.', 'Fee', [['w', 'Account']], [{ n: 'Overdraft', d: D(-12), a: 35, w: 'Checking' }]);
  spend('hsareceipts', 'HSA Receipts', 'heart-pulse', Z.te, '$1,240 you can reimburse later.', 'Medical costs paid out of pocket that you can reimburse from your HSA any time. Keep the receipts.', 'What for', [['p', 'Paid with']], [{ n: 'Dentist', d: D(-30), a: 180, p: 'Debit card' }]);
  spend('fsaspending', 'FSA Spending', 'heart-pulse', Z.b, '$620 of $2,000 used.', 'What you’ve spent from a flexible spending account. Use it before the deadline.', 'What for', [], [{ n: 'Glasses', d: D(-40), a: 320 }]);
  spend('taxdeductible', 'Tax-Deductible Expenses', 'file-text', Z.i, '$3,100 to deduct.', 'Spending you might deduct at tax time: donations, education, home office and more.', 'Expense', [['w', 'Category']]);
  spend('childcarepay', 'Childcare Payments', 'baby', Z.p, '$8,400 this year.', 'Daycare, camp and sitter payments, with provider details for the tax credit.', 'Provider', [['t', 'Tax ID if known']], [{ n: 'Little Sprouts Daycare', d: D(-3), a: 700, t: '' }]);
  spend('contributions', 'Contributions Log', 'piggy-bank', Z.g, '$4,500 into the IRA this year.', 'Money you’ve put into IRAs, 529s and other accounts, to stay under the yearly limits.', 'Account', [], [{ n: 'Roth IRA', d: D(-15), a: 500 }]);
  spend('cashwithdrawals', 'Cash Withdrawals', 'wallet', Z.y, '$260 in cash this month.', 'Cash you take out, so it doesn’t disappear from your budget.', 'From', [['w', 'For']], [{ n: 'ATM', d: D(-2), a: 60, w: 'Farmers market' }]);
  spend('hobbyspending', 'Hobby Spending', 'palette', Z.v, '$310 on photography this year.', 'What your hobbies really cost.', 'Item', [['h', 'Hobby']], [{ n: 'Lens filter', d: D(-8), a: 45, h: 'Photography' }]);
  spend('eatingout', 'Eating Out', 'utensils', Z.o, '$286 eating out this month.', 'Restaurants, takeout and coffee, all in one total.', 'Where', [], [{ n: 'Taco place', d: D(-1), a: 32 }, { n: 'Coffee', d: D(-2), a: 6 }]);
  spend('interestearned', 'Interest Earned', 'coins', Z.g, '$412 interest this year.', 'Interest from savings and CDs, for tax time.', 'Account', []);
  spend('saleslog', 'Things I Sold', 'tag', Z.am, '$840 from selling stuff.', 'Things you’ve sold online or locally and what you got.', 'Item', [['w', 'Sold on']], [{ n: 'Old bike', d: D(-20), a: 120, w: 'Marketplace' }]);

  L('refundsdue', 'Refunds Due', 'repeat', Z.b, '$128 still owed to you.', 'Refunds, returns and price adjustments you’re waiting on.',
    [['n', 'From'], ['a', 'Amount', 'money'], ['d', 'Expected by', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Got it', note: 'Refunded' }, total: { k: 'a', label: '# refunds, $ still owed', open: true }, seed: [{ n: 'Shoe return', a: 89, d: D(5) }] });
  L('rebates', 'Rebates to Claim', 'receipt', Z.y, '$50 rebate due by the 30th.', 'Mail-in and online rebates, their deadlines and whether they’ve arrived.',
    [['n', 'Rebate'], ['a', 'Amount', 'money'], ['d', 'Claim by', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Paid', note: 'Paid out' }, total: { k: 'a', label: '# rebates, $ to come', open: true }, seed: [] });
  L('storecredit', 'Store Credit', 'shopping-bag', Z.p, '$35 at the bookshop.', 'Store credit and return slips, so you remember to use them.',
    [['n', 'Store'], ['a', 'Amount', 'money'], ['d', 'Expires', 'date']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', total: { k: 'a', label: '# credits, $ to spend' }, seed: [] });
  L('kidsjars', 'Kids’ Savings Jars', 'piggy-bank', Z.p, 'Maya: $46. Leo: $22.', 'How much each child has saved, and what they’re saving for.',
    [['n', 'Child'], ['a', 'Saved', 'money'], ['w', 'Saving for']], { right: 'a', total: { k: 'a', label: '# kids, $ saved' }, seed: [{ n: 'Maya', a: 46, w: 'Lego set' }, { n: 'Leo', a: 22, w: 'Scooter' }] });
  L('safedeposit', 'Safe Deposit Box', 'lock', Z.k, 'Deeds, passports, coins.', 'What’s in your safe deposit box or home safe, so family knows too.',
    [['n', 'Item'], ['w', 'Where']], { count: '# items', seed: [{ n: 'House deed', w: 'Bank box' }, { n: 'Passports', w: 'Home safe' }] });
  L('stockwatch', 'Stock Watchlist', 'chart-line', Z.b, 'Watching 6 stocks.', 'Stocks or funds you’re interested in, with the price you’d buy at.',
    [['n', 'Ticker'], ['p', 'Price now', 'money'], ['t', 'Would buy at', 'money'], ['w', 'Why']], { right: 't', count: '# on the list', seed: [{ n: 'VTI', p: 280, t: 260, w: 'Index fund' }] });
  L('dividends', 'Dividends Received', 'coins', Z.g, '$1,180 in dividends this year.', 'Dividends received, by holding.',
    [['n', 'Holding'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ in all' }, seed: [] });
  L('clients', 'Clients', 'briefcase', Z.i, '5 clients, $85 an hour average.', 'Freelance or side-business clients: rate, contact and notes.',
    [['n', 'Client'], ['r', 'Rate', 'money'], ['c', 'Contact', 'tel'], ['note', 'Notes']], { sort: { k: 'n' }, right: 'r', count: '# clients', seed: [{ n: 'Bright Co', r: 85, c: '', note: 'Net 30' }] });
  L('estimatedtax', 'Estimated Tax Payments', 'calendar', Z.r, 'Q3 due September 15.', 'Quarterly estimated tax payments: due dates and what you paid.',
    [['n', 'Quarter'], ['d', 'Due', 'date'], ['a', 'Paid', 'money']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# payments, $ paid' }, seed: [] });
  L('moneywins', 'Money Wins', 'trophy', Z.y, 'Negotiated the phone bill down $20.', 'Every money win, big or small, to keep you going.',
    [['n', 'What I did'], ['d', 'Date', 'date'], ['a', 'Saved or earned', 'money']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# wins, $ in all' }, seed: [{ n: 'Cut the phone bill', d: D(-5), a: 240 }] });
  L('sinkingfunds', 'Sinking Funds', 'piggy-bank', Z.te, 'Car repairs: $600 of $1,000.', 'Money set aside for known costs: car repairs, holidays, insurance.',
    [['n', 'Fund'], ['s', 'Saved', 'money'], ['g', 'Goal', 'money']], { right: 's', total: { k: 's', label: '# funds, $ set aside' }, seed: [{ n: 'Car repairs', s: 600, g: 1000 }, { n: 'Holidays', s: 350, g: 800 }] });
  L('cancelledsubs', 'Cancelled Subscriptions', 'repeat', Z.g, '$43 a month saved.', 'Subscriptions you cancelled and what they cost, so you see the savings.',
    [['n', 'Subscription'], ['a', 'Was a month', 'money'], ['d', 'Cancelled', 'date']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# cancelled, $ a month saved' }, seed: [{ n: 'Second streaming service', a: 15.99, d: D(-30) }] });
  L('didntbuy', 'Didn’t Buy It', 'shopping-cart', Z.v, '$370 not spent.', 'Things you wanted but decided not to buy. Watch the total grow.',
    [['n', 'Item'], ['a', 'Price', 'money'], ['d', 'Date', 'date']], { sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# things, $ not spent' }, seed: [] });
  L('savingsbonds', 'Savings Bonds', 'file-text', Z.br, '4 bonds, $2,000 face value.', 'Savings bonds you own: serial number, value and when they mature.',
    [['n', 'Serial or name'], ['a', 'Face value', 'money'], ['d', 'Issued', 'date']], { right: 'a', total: { k: 'a', label: '# bonds, $ face value' }, seed: [] });
  L('deposits', 'Deposits Paid', 'key', Z.am, '$2,100 in deposits to get back.', 'Security and utility deposits you’ve paid and should get back.',
    [['n', 'For'], ['a', 'Amount', 'money'], ['d', 'Paid', 'date']], { right: 'a', toggle: { k: 'back', on: 'Returned', note: 'Returned' }, total: { k: 'a', label: '# deposits, $ out', open: true }, seed: [{ n: 'Apartment security deposit', a: 1800, d: D(-300) }] });
  L('creditreports', 'Credit Report Checks', 'list-checks', Z.k, 'Experian checked in May.', 'When you last checked each credit report and anything wrong you found.',
    [['n', 'Bureau'], ['d', 'Checked', 'date'], ['w', 'Anything wrong?']], { sort: { k: 'd', desc: true }, count: '# checks', seed: [{ n: 'Experian', d: D(-60), w: 'All fine' }] });
  L('bankbonuses', 'Bank Sign-Up Bonuses', 'gift', Z.g, '$300 if you deposit by June 1.', 'Bank and card bonuses: what you need to do and by when.',
    [['n', 'Offer'], ['a', 'Bonus', 'money'], ['d', 'Meet by', 'date'], ['w', 'Requirement']], { sort: { k: 'd' }, right: 'a', dueIn: 'd', toggle: { k: 'got', on: 'Paid', note: 'Paid' }, seed: [] });
  L('pointsbalances', 'Points Balances', 'star', Z.y, '84,000 airline miles.', 'How many points and miles you have in each program.',
    [['n', 'Program'], ['p', 'Points', 'number'], ['d', 'Expire', 'date']], { right: 'p', dueIn: 'd', count: '# programs', seed: [{ n: 'Airline miles', p: 84000, d: '' }] });

  return list;
}
