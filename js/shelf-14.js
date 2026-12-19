// Shelf, part fourteen: money.
import { records, checklist, ref, money, big, seg, fieldCss } from './engines.js';
import { D, shelfOf, f, o, R, M, calc, DATE } from './kit.js';

export function shelf14(doc) {
  const { list, A } = shelfOf(doc);

  A('paylog', 'money', 'Paycheck Log', 'wallet', '#3f7d3a', 'Every paycheck, and the year so far.',
    'Log each paycheck, gross and take-home, and see your total for the year. Handy for checking pay stubs.',
    'paycheck log pay stubs income salary take home net gross year to date',
    records({ key: 'paylog', title: 'Paycheck Log', fields: [['d', 'Payday', 'date'], ['g', 'Gross', 'money'], ['n', 'Take-home', 'money']], sort: { k: 'd', desc: true }, right: 'n', total: { k: 'n', label: '# paychecks, $ take-home' }, empty: 'Log a paycheck.',
      seed: [{ d: D(-2), g: 2400, n: 1785 }, { d: D(-16), g: 2400, n: 1785 }, { d: D(-30), g: 2400, n: 1790 }] }));

  A('sidehustle', 'money', 'Side Income', 'briefcase', '#ea7a24', 'Extra money from the side gig.',
    'Log money from side work, freelancing or selling things, so you know the total at tax time.',
    'side income hustle gig freelance extra money earnings 1099 tax log',
    records({ key: 'sidehustle', title: 'Side Income', fields: [['n', 'What for'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ in all' }, empty: 'Log some income.',
      seed: [{ n: 'Logo design', d: D(-4), a: 350 }, { n: 'Dog sitting', d: D(-12), a: 120 }, { n: 'Sold old bike', d: D(-25), a: 180 }] }));

  A('salestax', 'money', 'Sales Tax', 'receipt', '#2f6fe4', '$49.99 plus 8.25% tax.',
    'Add sales tax to a price, or take it off a total to see the price before tax.',
    'sales tax calculator add remove tax price total before after rate',
    calc('salestax', 'Sales Tax', '',
      f('mode', 'I have the', '', o([['add', 'Price before tax'], ['rem', 'Total with tax']])) + f('p', 'Amount ($)', 49.99) + f('r', 'Tax rate (%)', 8.25, undefined, true),
      R('b', 'Before tax') + R('t', 'Tax') + M('a', 'With tax'),
      `function go() { const r = v('r') / 100, b = $('mode').value === 'add' ? v('p') : v('p') / (1 + r); put('b', $$(b)); put('t', $$(b * r)); put('a', $$(b * (1 + r))); }`));

  A('tipcalc', 'money', 'Tip Calculator', 'coins', '#ca8a04', '20% on $64 is $12.80.',
    'Work out the tip and total, with quick percentages and rounding up to the nearest dollar.',
    'tip calculator gratuity restaurant percent 15 18 20 bill total round up',
    calc('tipcalc', 'Tip Calculator', '',
      f('b', 'Bill ($)', 64) + f('p', 'Tip', '', o([['20', '20%'], ['15', '15%'], ['18', '18%'], ['22', '22%'], ['25', '25%']])) + f('n', 'People', 1) + f('rd', 'Round up', '', o([['0', 'No'], ['1', 'To the dollar']])),
      R('t', 'Tip') + R('each', 'Each person') + M('tot', 'Total'),
      `function go() { let t = (v('b') * +$('p').value) / 100, tot = v('b') + t; if ($('rd').value === '1') { tot = Math.ceil(tot); t = tot - v('b'); } put('t', $$(t)); put('tot', $$(tot)); put('each', $$(tot / Math.max(1, v('n')))); }`));

  A('mortgage', 'money', 'Mortgage Calculator', 'house', '#0e7490', 'The real monthly payment.',
    'Monthly mortgage payment from the price, down payment, rate and term, with property tax and insurance added.',
    'mortgage calculator monthly payment home loan interest rate down payment property tax insurance',
    calc('mortgage', 'Mortgage Calculator', '',
      f('p', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('r', 'Interest rate (%)', 6.5) + f('y', 'Term', '', o([['30', '30 years'], ['15', '15 years'], ['20', '20 years']])) + f('tx', 'Property tax ($/yr)', 4800) + f('ins', 'Insurance ($/yr)', 1500),
      R('loan', 'Loan') + R('pi', 'Principal and interest') + R('ti', 'Tax and insurance') + M('m', 'Monthly payment'),
      `function go() { const loan = v('p') * (1 - v('dp') / 100), r = v('r') / 100 / 12, n = +$('y').value * 12, pi = r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n, ti = (v('tx') + v('ins')) / 12;
  put('loan', $$(loan)); put('pi', $$(pi)); put('ti', $$(ti)); put('m', $$(pi + ti)); }`));

  A('rentafford', 'money', 'Rent Budget', 'key', '#7c5a3a', 'How much rent can I afford?',
    'How much rent fits your income using the common 30% rule, and the income landlords often want (3× rent).',
    'rent affordability how much rent can i afford 30 percent rule income apartment',
    calc('rentafford', 'Rent Budget', '',
      f('i', 'Yearly income before tax ($)', 60000, undefined, true),
      R('ll', 'Income landlords want for that') + M('r', 'Rent up to (30%)'),
      `function go() { const r = (v('i') / 12) * 0.3; put('r', $$(r) + ' a month'); put('ll', $$(r * 3 * 12) + ' a year'); }`));

  A('ccpayoff', 'money', 'Credit Card Payoff', 'credit-card', '#d93f4c', 'Paid off in 14 months.',
    'How long it takes to pay off a credit card balance at a monthly payment, and how much interest it costs.',
    'credit card payoff calculator balance interest apr months debt payment',
    calc('ccpayoff', 'Credit Card Payoff', '',
      f('b', 'Balance ($)', 3000) + f('r', 'APR (%)', 22) + f('p', 'Monthly payment ($)', 250, undefined, true),
      R('i', 'Interest paid') + M('m', 'Paid off in'),
      `function go() { let b = v('b'), n = 0, int = 0; const r = v('r') / 100 / 12, p = v('p');
  if (p <= b * r) { put('m', 'Never at this payment'); put('i', 'Pay at least ' + $$(b * r + 1)); return; }
  while (b > 0.005 && n < 1200) { const i = b * r; int += i; b = b + i - p; n++; }
  put('m', n + (n === 1 ? ' month' : ' months') + (n >= 12 ? ' (' + num(n / 12) + ' years)' : '')); put('i', $$(int)); }`));

  A('inflation', 'money', 'Inflation Calculator', 'chart-line', '#4338ca', 'What $100 will cost in 10 years.',
    'See what something will cost in the future at a steady inflation rate, or what today’s money will be worth.',
    'inflation calculator future value prices purchasing power cost of living',
    calc('inflation', 'Inflation Calculator', '',
      f('a', 'Amount today ($)', 100) + f('r', 'Inflation a year (%)', 3) + f('y', 'Years', 10, undefined, true),
      R('w', 'What today’s amount will buy then') + M('c', 'Will cost'),
      `function go() { const k = Math.pow(1 + v('r') / 100, v('y')); put('c', $$(v('a') * k)); put('w', $$(v('a') / k) + ' of today’s money'); }`));

  A('retirement', 'money', 'Retirement Number', 'piggy-bank', '#3f7d3a', 'How much to retire on $50k a year.',
    'A rough savings target for retirement using the 4% rule: about 25 times the yearly spending your savings need to cover.',
    'retirement number savings target 4 percent rule fire nest egg how much',
    calc('retirement', 'Retirement Number', 'A rule of thumb, not advice.',
      f('s', 'Yearly spending in retirement ($)', 50000) + f('o', 'Other income, e.g. pension ($/yr)', 20000),
      R('gap', 'Savings must cover') + M('t', 'Savings target'),
      `function go() { const gap = Math.max(0, v('s') - v('o')); put('gap', $$(gap) + ' a year'); put('t', $$(gap * 25)); }`));

  A('emergencyfund', 'money', 'Emergency Fund', 'umbrella', '#0e7490', '3 to 6 months of costs.',
    'Work out an emergency fund target from your monthly essentials, and how far along you are.',
    'emergency fund savings target months expenses rainy day fund calculator',
    calc('emergencyfund', 'Emergency Fund', 'Aim for 3 to 6 months of essentials.',
      f('e', 'Monthly essentials ($)', 3000) + f('m', 'Months', '', o([['6', '6 months'], ['3', '3 months'], ['9', '9 months'], ['12', '12 months']])) + f('h', 'Saved so far ($)', 5000, undefined, true),
      R('pc', 'Progress') + R('l', 'Still to save') + M('t', 'Target'),
      `function go() { const t = v('e') * +$('m').value; put('t', $$(t)); put('l', $$(Math.max(0, t - v('h')))); put('pc', (t ? Math.min(100, Math.round((v('h') / t) * 100)) : 0) + '%'); }`));

  A('investments', 'money', 'Investments', 'chart-bar', '#6550e8', 'What your holdings are worth.',
    'List what you hold, the number of shares and the latest price you looked up, for a quick total. Prices are typed in, not live.',
    'investments portfolio stocks funds shares holdings value total tracker',
    records({ key: 'investments', title: 'Investments', sub: 'Type in prices yourself.', fields: [['n', 'Holding, e.g. Index fund'], ['sh', 'Shares', 'number'], ['v', 'Value now', 'money']], right: 'v', total: { k: 'v', label: '# holdings, $ in all' }, empty: 'Add a holding.',
      seed: [{ n: 'Total market index fund', sh: 120, v: 31200 }, { n: 'Bond fund', sh: 300, v: 6150 }, { n: 'Cash', sh: '', v: 2000 }] }));

  A('bigpurchases', 'money', 'Big Purchases', 'shopping-bag', '#b45309', 'When you bought the TV, and for how much.',
    'A record of big purchases: what, when, where and how much, for warranties, insurance and resale.',
    'big purchases record receipts what i bought price date store insurance',
    records({ key: 'bigpurchases', title: 'Big Purchases', fields: [['n', 'What'], ['d', 'Bought', 'date'], ['w', 'Where'], ['p', 'Price', 'money']], sort: { k: 'd', desc: true }, right: 'p', total: { k: 'p', label: '# purchases, $ in all' }, empty: 'Add a purchase.',
      seed: [{ n: 'TV, 65 inch', d: D(-300), w: 'Best Buy', p: 799 }, { n: 'Sofa', d: D(-500), w: 'IKEA', p: 1100 }, { n: 'Laptop', d: D(-120), w: 'Apple', p: 1299 }] }));

  A('tosell', 'money', 'Things to Sell', 'tag', '#c2417a', 'Listed: $340. Sold: $120.',
    'What you’re selling online or locally, the asking price, and what’s sold.',
    'things to sell selling online marketplace ebay listing declutter sold price',
    records({ key: 'tosell', title: 'Things to Sell', fields: [['n', 'Item'], ['w', 'Where listed'], ['p', 'Price', 'money']], toggle: { k: 'sold', on: 'Sold', note: 'Sold' }, right: 'p', total: { k: 'p', label: '# items, $ still listed', open: true }, empty: 'Add something to sell.',
      seed: [{ n: 'Old bike', w: 'Marketplace', p: 120, sold: 1 }, { n: 'Stroller', w: 'Marketplace', p: 90 }, { n: 'Desk chair', w: 'Craigslist', p: 60 }] }));

  A('annualcosts', 'money', 'Yearly Costs', 'calendar', '#4338ca', 'The bills that come once a year.',
    'The costs that come once a year, like car registration and memberships, and what to set aside each month for them.',
    'yearly costs annual expenses once a year sinking fund registration memberships insurance',
    records({ key: 'annualcosts', title: 'Yearly Costs', fields: [['n', 'What'], ['m', 'Month due'], ['a', 'Cost', 'money']], right: 'a', total: { k: 'a', label: '$ a year. Set aside a twelfth each month.' }, empty: 'Add a yearly cost.',
      seed: [{ n: 'Car registration', m: 'March', a: 180 }, { n: 'Amazon Prime', m: 'June', a: 139 }, { n: 'Car insurance', m: 'October', a: 1200 }, { n: 'Property tax', m: 'December', a: 4800 }] }));

  A('hourlyrate', 'money', 'Freelance Rate', 'clock', '#0f8a7e', 'What to charge per hour.',
    'Work out an hourly rate for freelance work from the income you want, time off and billable hours, plus self-employment costs.',
    'freelance rate hourly rate calculator what to charge contractor self employed consulting',
    calc('hourlyrate', 'Freelance Rate', '',
      f('i', 'Income you want ($/yr)', 80000) + f('c', 'Business costs ($/yr)', 6000) + f('h', 'Billable hours a week', 25) + f('w', 'Weeks off a year', 6) + f('tx', 'Set aside for tax (%)', 25, undefined, true),
      R('hrs', 'Billable hours a year') + R('day', 'Day rate (7 hours)') + M('r', 'Hourly rate'),
      `function go() { const hrs = v('h') * (52 - v('w')), need = (v('i') + v('c')) / (1 - Math.min(90, v('tx')) / 100), r = hrs ? need / hrs : 0; put('hrs', Math.round(hrs).toLocaleString()); put('r', $$(r)); put('day', $$(r * 7)); }`));

  A('margin', 'money', 'Profit Margin', 'chart-line', '#3f7d3a', 'Cost $12, price $20: 40% margin.',
    'Margin and markup from cost and price, or the price you need for a target margin.',
    'profit margin markup calculator cost price small business selling pricing',
    calc('margin', 'Profit Margin', '',
      f('c', 'Cost ($)', 12) + f('p', 'Price ($)', 20) + f('t', 'Target margin (%)', 50, undefined, true),
      R('pr', 'Profit') + R('mu', 'Markup') + R('need', 'Price for target margin') + M('m', 'Margin'),
      `function go() { const c = v('c'), p = v('p'); put('pr', $$(p - c)); put('m', p ? num(((p - c) / p) * 100) + '%' : '–'); put('mu', c ? num(((p - c) / c) * 100) + '%' : '–'); put('need', v('t') < 100 ? $$(c / (1 - v('t') / 100)) : '–'); }`));

  A('breakeven', 'money', 'Break-Even', 'scale', '#ea7a24', 'Sell 84 to cover your costs.',
    'How many you need to sell to cover your fixed costs, from the price and the cost of each one.',
    'break even calculator units sell fixed costs small business craft fair pricing',
    calc('breakeven', 'Break-Even', '',
      f('fx', 'Fixed costs ($)', 500) + f('p', 'Price each ($)', 15) + f('c', 'Cost each ($)', 9),
      R('per', 'Profit on each') + M('n', 'Sales to break even'),
      `function go() { const per = v('p') - v('c'); put('per', $$(per)); put('n', per > 0 ? Math.ceil(v('fx') / per).toLocaleString() : 'Price must be above cost'); }`));

  A('envelopes100', 'money', '100 Envelope Challenge', 'layout-grid', '#c2417a', 'Pick an envelope, save that much.',
    'The 100 envelope challenge: tap a number from 1 to 100 and save that many dollars. Fill them all to save $5,050.',
    'envelope challenge 100 envelopes savings game save money 5050',
    {
      css: `${big}.big b{font-size:44px}.gr{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:14px}.gr button{min-height:34px;padding:0;font-size:13px}.gr button.on{background:var(--accent);color:#fff}`,
      body: `<h1>100 Envelope Challenge</h1><div class="card big"><span class="mute" id="k"></span><b id="t"></b><span class="mute" id="l"></span></div><button class="primary" id="pick" style="width:100%;margin-top:12px">Pick a random envelope</button><div class="gr" id="gr"></div>`,
      js: money + `let s = load('envelopes100', [3, 17, 42, 8, 25]);
function render() { const t = s.reduce((a, x) => a + x, 0); $('t').textContent = $$(t); $('k').textContent = s.length + ' of 100 envelopes'; $('l').textContent = $$(5050 - t) + ' to go';
  $('gr').innerHTML = Array.from({ length: 100 }, (_, i) => i + 1).map((n) => '<button data-n="' + n + '" class="' + (s.includes(n) ? 'on' : '') + '">' + n + '</button>').join(''); }
$('gr').onclick = (e) => { const n = +e.target.dataset.n; if (!n) return; s = s.includes(n) ? s.filter((x) => x !== n) : s.concat(n); keep('envelopes100', s); render(); };
$('pick').onclick = () => { const left = Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => !s.includes(n)); if (!left.length) return; const n = left[Math.floor(Math.random() * left.length)]; if (confirm('Envelope ' + n + ': put ' + $$(n) + ' aside?')) { s.push(n); keep('envelopes100', s); render(); } };
render();`,
    });

  A('bankaccounts', 'money', 'Bank Accounts', 'wallet', '#23201b', 'Which account is for what.',
    'Your accounts and what each is for, with the last four digits only. Never store full numbers or passwords here.',
    'bank accounts list checking savings credit cards last four digits purpose',
    records({ key: 'bankaccounts', title: 'Bank Accounts', sub: 'Last four digits only.', fields: [['n', 'Account'], ['b', 'Bank'], ['l4', 'Last 4'], ['u', 'Used for']], group: 'b', count: '# accounts', empty: 'Add an account.',
      seed: [{ n: 'Checking', b: 'Chase', l4: '4821', u: 'Bills and paycheck' }, { n: 'High-yield savings', b: 'Ally', l4: '0093', u: 'Emergency fund' }, { n: 'Visa card', b: 'Chase', l4: '7710', u: 'Groceries and gas' }] }));

  A('payday', 'money', 'Payday Countdown', 'calendar-check', '#3f7d3a', 'Payday in 4 days.',
    'How many days until your next payday, for weekly, every-two-weeks, twice-a-month or monthly pay.',
    'payday countdown next payday days until paycheck biweekly weekly monthly',
    {
      css: `${big}${fieldCss}.big b{font-size:72px}`,
      body: `<h1>Payday Countdown</h1><div class="card big"><span class="mute" id="k"></span><b id="n"></b><span class="mute" id="d"></span></div><div class="fl"><label>A recent payday<input id="last" type="date"></label><label>Paid<select id="fr"><option value="14">Every 2 weeks</option><option value="7">Weekly</option><option value="sm">1st and 15th</option><option value="m">Monthly</option></select></label></div>`,
      js: `let s = load('payday', { last: dayKey(daysAgo(10)), fr: '14' });
function next() { const t = toDate(dayKey());
  if (s.fr === 'sm') { const d = new Date(t); if (d.getDate() <= 1) return new Date(d.getFullYear(), d.getMonth(), 1); if (d.getDate() <= 15) return new Date(d.getFullYear(), d.getMonth(), 15); return new Date(d.getFullYear(), d.getMonth() + 1, 1); }
  const d = toDate(s.last);
  if (s.fr === 'm') { const day = d.getDate(); let x = new Date(t.getFullYear(), t.getMonth(), day); if (x < t) x = new Date(t.getFullYear(), t.getMonth() + 1, day); return x; }
  const st = +s.fr; while (d < t) d.setDate(d.getDate() + st); while (d - t >= st * 864e5) d.setDate(d.getDate() - st); return d; }
function render() { const nx = next(), n = daysBetween(new Date(), nx); $('n').textContent = n === 0 ? 'Today!' : n; $('k').textContent = n === 0 ? 'It’s payday' : n === 1 ? 'day until payday' : 'days until payday';
  $('d').textContent = nx.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); $('last').value = s.last; $('fr').value = s.fr; $('last').disabled = s.fr === 'sm'; }
$('last').onchange = () => { if ($('last').value) { s.last = $('last').value; keep('payday', s); render(); } };
$('fr').onchange = () => { s.fr = $('fr').value; keep('payday', s); render(); };
render();`,
    });

  A('medicalbills', 'money', 'Medical Bills', 'stethoscope', '#d93f4c', 'What you owe the clinic.',
    'Track medical bills: who sent it, what insurance covered and what you owe. Tick them off as you pay.',
    'medical bills hospital doctor insurance owe pay eob healthcare costs',
    records({ key: 'medicalbills', title: 'Medical Bills', fields: [['n', 'From, e.g. City Clinic'], ['d', 'Due', 'date'], ['note', 'What for'], ['a', 'You owe', 'money']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, right: 'a', total: { k: 'a', label: '# bills, $ still owed', open: true }, empty: 'Add a bill.',
      seed: [{ n: 'City Clinic', d: D(12), note: 'Checkup, after insurance', a: 45 }, { n: 'Lab Corp', d: D(20), note: 'Blood work', a: 120 }] }));

  A('claims', 'money', 'Insurance Claims', 'file-text', '#2f6fe4', 'Claim #4471, waiting to hear.',
    'Keep track of insurance claims: claim number, who you spoke to, and where it stands.',
    'insurance claims claim number status car home health adjuster follow up',
    records({ key: 'claims', title: 'Insurance Claims', fields: [['n', 'What happened'], ['c', 'Claim number'], ['d', 'Filed', 'date'], ['st', 'Status or contact']], sort: { k: 'd', desc: true }, toggle: { k: 'closed', on: 'Closed', note: 'Closed' }, count: '# claims', empty: 'Add a claim.',
      seed: [{ n: 'Hail damage to roof', c: '4471-22', d: D(-30), st: 'Adjuster visit booked' }, { n: 'Cracked windshield', c: 'AU-9902', d: D(-90), st: 'Paid', closed: 1 }] }));

  A('reimburse', 'money', 'Reimbursements', 'receipt', '#ca8a04', 'Work owes you $86.',
    'Money you’re owed back from work, an FSA or a friend. Tick it when it lands.',
    'reimbursements owed back work expenses fsa hsa claim refund pay back',
    records({ key: 'reimburse', title: 'Reimbursements', fields: [['n', 'What for'], ['w', 'Who pays you back'], ['a', 'Amount', 'money']], toggle: { k: 'got', on: 'Paid back', note: 'Paid back' }, right: 'a', total: { k: 'a', label: '# items, $ still owed to you', open: true }, empty: 'Add something you’re owed.',
      seed: [{ n: 'Client lunch', w: 'Work', a: 64 }, { n: 'Parking at conference', w: 'Work', a: 22 }, { n: 'Glasses', w: 'FSA', a: 180 }] }));

  A('taxdates', 'money', 'Tax Deadlines', 'calendar', '#4338ca', 'Estimated tax due September 15.',
    'The usual US federal tax deadlines for individuals. When a date falls on a weekend or holiday, it moves to the next business day.',
    'tax deadlines dates irs april 15 estimated quarterly taxes extension calendar',
    ref({ title: 'Tax Deadlines', sub: 'US federal, for individuals.', note: 'Dates shift to the next business day when they land on a weekend or holiday. States differ.', sections: [
      ['Every year', [['January 15', 'Q4 estimated tax payment'], ['January 31', 'Employers send W-2s and most 1099s'], ['April 15', 'Tax return due, and Q1 estimated payment'], ['June 15', 'Q2 estimated payment'], ['September 15', 'Q3 estimated payment'], ['October 15', 'Deadline if you filed an extension']]]] }));

  A('holidaytips', 'money', 'Holiday Tips', 'gift', '#3f7d3a', 'The mail carrier, the sitter, the teacher.',
    'Who you thank with a tip or gift at the holidays, how much, and whether it’s done.',
    'holiday tips gifts thank you mail carrier teacher babysitter cleaner year end',
    records({ key: 'holidaytips', title: 'Holiday Tips', fields: [['n', 'Who'], ['g', 'Gift or cash'], ['a', 'Amount', 'money']], toggle: { k: 'done', on: 'Given', note: 'Given' }, right: 'a', total: { k: 'a', label: '# people, $ in all' }, empty: 'Add someone to thank.',
      seed: [{ n: 'Babysitter', g: 'Cash', a: 60 }, { n: 'Mail carrier', g: 'Gift card', a: 20 }, { n: 'Teacher', g: 'Gift card', a: 25 }, { n: 'House cleaner', g: 'Cash', a: 100 }] }));

  A('grocerybudget', 'money', 'Grocery Budget', 'shopping-cart', '#0f8a7e', '$142 of $200 this week.',
    'Set a weekly grocery budget and log each shop. It shows what’s left for the week, starting fresh each Monday.',
    'grocery budget weekly food spending shopping trips limit left this week',
    {
      css: `${big}.big b{font-size:52px}.bar{height:10px;border-radius:5px;background:rgba(35,32,27,.08);overflow:hidden;margin-top:12px}.bar i{display:block;height:100%;background:var(--accent)}.bar i.over{background:#b8441f}`,
      body: `<h1>Grocery Budget</h1><div class="card big"><span class="mute" id="k"></span><b id="left"></b><div class="bar"><i id="bar"></i></div></div>
<form class="add" id="f"><input id="w" placeholder="Store"><input id="a" type="number" step="any" min="0" placeholder="$" style="flex:0 0 90px"><button class="primary">Add</button></form>
<label class="mute" style="display:flex;gap:10px;align-items:center;margin-top:10px">Weekly budget $<input id="b" type="number" min="0" step="any" style="flex:1"></label><div class="list" id="list"></div>`,
      js: money + `let s = load('grocerybudget', { b: 200, trips: [{ at: Date.now() - 864e5, w: 'Costco', a: 96 }, { at: Date.now() - 3600e3, w: 'Corner shop', a: 18.5 }] });
const monday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; };
function render() { const wk = s.trips.filter((x) => x.at >= monday()), sp = wk.reduce((t, x) => t + x.a, 0), l = s.b - sp;
  $('left').textContent = l >= 0 ? $$(l) + ' left' : $$(-l) + ' over'; $('k').textContent = $$(sp) + ' of ' + $$(s.b) + ' this week';
  $('bar').style.width = Math.min(100, s.b ? (sp / s.b) * 100 : 0) + '%'; $('bar').className = l < 0 ? 'over' : ''; $('b').value = s.b;
  $('list').innerHTML = s.trips.slice().reverse().slice(0, 30).map((x) => '<div class="card item' + (x.at < monday() ? ' past' : '') + '"><div class="t"><b>' + esc(x.w || 'Groceries') + '</b><small>' + short(x.at) + '</small></div><span style="font-weight:600">' + $$(x.a) + '</span><button class="x" data-at="' + x.at + '" aria-label="Remove">✕</button></div>').join(''); }
$('f').onsubmit = (e) => { e.preventDefault(); const a = parseFloat($('a').value); if (isNaN(a)) return; s.trips.push({ at: Date.now(), w: $('w').value.trim(), a }); $('w').value = $('a').value = ''; keep('grocerybudget', s); render(); };
$('list').onclick = (e) => { const at = +e.target.dataset.at; if (at) { s.trips = s.trips.filter((x) => x.at !== at); keep('grocerybudget', s); render(); } };
$('b').oninput = () => { s.b = +$('b').value || 0; keep('grocerybudget', s); render(); };
render();`,
    });

  A('rule72', 'money', 'Doubling Time', 'hourglass', '#ea7a24', 'At 7%, money doubles in about 10 years.',
    'How long it takes money to double at a yearly return, by the rule of 72 and the exact maths.',
    'rule of 72 doubling time investment return interest double money years',
    calc('rule72', 'Doubling Time', '',
      f('r', 'Yearly return (%)', 7, undefined, true),
      R('e', 'Exact') + M('q', 'Rule of 72'),
      `function go() { const r = v('r'); put('q', r ? num(72 / r) + ' years' : '–'); put('e', r ? num(Math.log(2) / Math.log(1 + r / 100)) + ' years' : '–'); }`));

  A('raise', 'money', 'Raise Calculator', 'trophy', '#c2417a', 'A 4% raise is $2,400 more a year.',
    'See your new pay after a raise, by percent or by dollar amount, yearly and per paycheck.',
    'raise calculator salary increase percent new pay promotion paycheck',
    calc('raise', 'Raise Calculator', '',
      f('s', 'Current yearly pay ($)', 60000) + f('mode', 'Raise as', '', o([['p', 'Percent'], ['d', 'Dollars a year']])) + f('r', 'Raise', 4) + f('pp', 'Paychecks a year', '', o([['26', '26 (every 2 weeks)'], ['24', '24 (twice a month)'], ['12', '12 (monthly)'], ['52', '52 (weekly)']])),
      R('more', 'More a year') + R('pc', 'More per paycheck (before tax)') + M('n', 'New yearly pay'),
      `function go() { const more = $('mode').value === 'p' ? (v('s') * v('r')) / 100 : v('r'); put('more', $$(more)); put('n', $$(v('s') + more)); put('pc', $$(more / +$('pp').value)); }`));

  A('billnegotiate', 'money', 'Lower Your Bills', 'phone', '#2f6fe4', 'Call and ask for the new-customer price.',
    'A checklist for cutting regular bills: what to call about, and what to say.',
    'lower bills negotiate save money cable internet phone insurance call retention',
    checklist({ key: 'billnegotiate', title: 'Lower Your Bills', sub: 'One call a week.', sections: [
      ['Call about', ['Internet', 'Phone plan', 'Car insurance quote', 'Home or renters insurance quote', 'Streaming and subscriptions', 'Gym membership']],
      ['What to say', ['Ask for the current promotion', 'Mention a competitor’s price', 'Ask for the retention department', 'Ask what’s the lowest plan that fits', 'Write down the new price and end date']]] }));

  A('moneyreview', 'money', 'Monthly Money Check-In', 'notebook-pen', '#7c5a3a', 'Fifteen minutes on the first of the month.',
    'A short monthly money routine. Uncheck it all at the start of each month.',
    'monthly money review check in budget routine finances first of month',
    checklist({ key: 'moneyreview', title: 'Monthly Money Check-In', sub: 'About 15 minutes.', sections: [
      ['Look back', ['Check account balances', 'Read last month’s card statement', 'Spot any charges you don’t recognise', 'Compare spending to the budget']],
      ['Look ahead', ['Bills due this month', 'Yearly costs coming up', 'Move money to savings', 'Pay extra on a debt if you can']]] }));

  A('costperuse', 'money', 'Cost per Use', 'scale', '#0e7490', 'The $200 boots, worn 300 times.',
    'Is it worth it? Divide the price by how often you’ll use it, to compare a cheap thing with a good one.',
    'cost per use calculator worth it value compare buy quality price wear',
    calc('costperuse', 'Cost per Use', 'Compare two options.',
      f('a', 'Option A price ($)', 60) + f('au', 'Times you’ll use it', 40) + f('b', 'Option B price ($)', 200) + f('bu', 'Times you’ll use it', 300),
      R('ca', 'Option A, each use') + R('cb', 'Option B, each use') + M('w', 'Better value'),
      `function go() { const ca = v('au') ? v('a') / v('au') : 0, cb = v('bu') ? v('b') / v('bu') : 0; put('ca', $$(ca)); put('cb', $$(cb)); put('w', !ca || !cb ? '–' : ca === cb ? 'The same' : ca < cb ? 'Option A' : 'Option B'); }`));

  A('carafford', 'money', 'Car Budget', 'car', '#d93f4c', 'How much car fits your pay?',
    'A car price that fits your budget, using the common 20/4/10 rule: 20% down, a 4-year loan, and car costs under 10% of income.',
    'car affordability how much car can i afford 20 4 10 rule budget loan',
    calc('carafford', 'Car Budget', '20% down, 4-year loan, under 10% of income.',
      f('i', 'Yearly income ($)', 60000) + f('r', 'Loan rate (%)', 7) + f('ins', 'Insurance and gas ($/mo)', 250, undefined, true),
      R('pay', 'Car payment up to') + M('p', 'Car price up to'),
      `function go() { const pay = Math.max(0, (v('i') / 12) * 0.1 - v('ins')), r = v('r') / 100 / 12, n = 48, loan = r ? (pay * (1 - Math.pow(1 + r, -n))) / r : pay * n;
  put('pay', $$(pay) + ' a month'); put('p', $$(loan / 0.8)); }`));

  A('waitlist', 'money', '30-Day Wait List', 'hourglass', '#6550e8', 'Still want it in a month?',
    'Put things you want to buy on a list and wait 30 days. If you still want it, buy it; if not, you’ve saved the money.',
    'impulse buying 30 day rule wait list want to buy save money spending',
    records({ key: 'waitlist', title: '30-Day Wait List', sub: 'Ready when the date comes.', fields: [['n', 'What you want'], ['p', 'Price', 'money'], ['d', 'Decide on', 'date']], sort: { k: 'd' }, dueIn: 'd', toggle: { k: 'skip', on: 'Didn’t need it', note: 'Skipped, money saved' }, right: 'p', empty: 'Add something you want.',
      seed: [{ n: 'Espresso machine', p: 399, d: D(18) }, { n: 'New headphones', p: 249, d: D(4) }] }));

  A('weddingbudget', 'money', 'Wedding Budget', 'party-popper', '#ca8a04', '$18,400 of $25,000 planned.',
    'Each part of the wedding, the planned cost and what’s paid, with a running total.',
    'wedding budget planner costs venue catering photographer dress spending',
    records({ key: 'weddingbudget', title: 'Wedding Budget', fields: [['n', 'What'], ['a', 'Cost', 'money'], ['note', 'Vendor or note']], toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, right: 'a', total: { k: 'a', label: '# items, $ planned' }, empty: 'Add a wedding cost.',
      seed: [{ n: 'Venue', a: 8000, note: 'Deposit paid', paid: 1 }, { n: 'Catering', a: 6500 }, { n: 'Photographer', a: 2800 }, { n: 'Dress', a: 1100, paid: 1 }] }));

  return list;
}
