// Shelf, part twenty-three: money (calculators).
import { shelfOf, f, o, R, M, calc } from './kit.js';

export function shelf23(doc) {
  const { list, A } = shelfOf(doc);
  const pmt = `const pmt = (p, apr, n) => { const r = apr / 100 / 12; return r ? (p * r) / (1 - Math.pow(1 + r, -n)) : p / n; };`;

  A('leasevsbuy', 'money', 'Lease or Buy a Car', 'car', '#2f6fe4', 'Buying costs $3,100 less over 3 years.',
    'Compare the cost of leasing a car with buying it on a loan, over the lease term, counting what the car is worth at the end.',
    'lease vs buy car compare lease payment loan resale value cost',
    calc('leasevsbuy', 'Lease or Buy a Car', 'Over the lease term.',
      f('lp', 'Lease payment ($/mo)', 399) + f('ld', 'Lease down ($)', 2000) + f('lm', 'Lease months', 36) + f('pr', 'Car price ($)', 35000) + f('dn', 'Loan down ($)', 5000) + f('r', 'Loan rate (%)', 6.5) + f('n', 'Loan months', 60) + f('rv', 'Worth after lease term (%)', 60),
      R('lc', 'Lease costs you') + R('bc', 'Buying costs you, minus the car’s value') + M('w', 'Cheaper'),
      pmt + `function go() { const lc = v('lp') * v('lm') + v('ld'); const loan = v('pr') - v('dn'), p = pmt(loan, v('r'), v('n')), m = v('lm'), r = v('r') / 100 / 12;
  let bal = loan; for (let i = 0; i < m && i < v('n'); i++) bal = bal * (1 + r) - p; bal = Math.max(0, bal);
  const bc = v('dn') + p * Math.min(m, v('n')) + bal - v('pr') * v('rv') / 100;
  put('lc', $$(lc)); put('bc', $$(bc)); put('w', (bc < lc ? 'Buying, by ' : 'Leasing, by ') + $$(Math.abs(lc - bc))); }`));

  A('rentvsbuy', 'money', 'Rent or Buy a Home', 'house', '#0e7490', 'Buying wins after about 6 years.',
    'A rough comparison of renting and buying a home: the monthly costs, and what you’d have after some years. A guide, not advice.',
    'rent vs buy home calculator compare mortgage renting equity years',
    calc('rentvsbuy', 'Rent or Buy a Home', 'A rough guide.',
      f('rent', 'Rent ($/mo)', 2000) + f('pr', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('r', 'Mortgage rate (%)', 6.5) + f('own', 'Tax, insurance, upkeep (%/yr)', 2.5) + f('g', 'Home value growth (%/yr)', 3) + f('y', 'Years you’d stay', 7, undefined, true),
      R('m', 'Owning, first month') + R('rc', 'Renting, all years') + R('oc', 'Owning, all years, minus equity') + M('w', 'Cheaper'),
      pmt + `function go() { const loan = v('pr') * (1 - v('dp') / 100), p = pmt(loan, v('r'), 360), n = v('y') * 12, r = v('r') / 100 / 12;
  let bal = loan; for (let i = 0; i < n; i++) bal = bal * (1 + r) - p; const val = v('pr') * Math.pow(1 + v('g') / 100, v('y'));
  const own = p * n + (v('pr') * v('own') / 100) * v('y') + v('pr') * 0.06 - (val - Math.max(0, bal)) + v('pr') * v('dp') / 100;
  let rc = 0; for (let i = 0; i < v('y'); i++) rc += v('rent') * 12 * Math.pow(1.03, i);
  put('m', $$(p + v('pr') * v('own') / 100 / 12)); put('rc', $$(rc)); put('oc', $$(own)); put('w', (own < rc ? 'Buying, by ' : 'Renting, by ') + $$(Math.abs(rc - own))); }`));

  A('extramortgage', 'money', 'Extra Mortgage Payments', 'house', '#3f7d3a', '$200 extra: done 6 years sooner.',
    'See how much sooner you pay off a mortgage, and how much interest you save, by paying a little extra each month.',
    'extra mortgage payment payoff early interest saved principal prepay',
    calc('extramortgage', 'Extra Mortgage Payments', '',
      f('b', 'Loan balance ($)', 300000) + f('r', 'Rate (%)', 6.5) + f('y', 'Years left', 30) + f('x', 'Extra a month ($)', 200),
      R('n0', 'Paid off without extra') + R('n1', 'Paid off with extra') + M('s', 'Interest saved'),
      pmt + `function go() { const r = v('r') / 100 / 12, p = pmt(v('b'), v('r'), v('y') * 12);
  const run = (x) => { let b = v('b'), n = 0, i = 0; while (b > 0.01 && n < 1200) { const t = b * r; i += t; b = b + t - p - x; n++; } return [n, i]; };
  const [a, ia] = run(0), [c, ic] = run(v('x')); const yrs = (n) => Math.floor(n / 12) + ' yrs ' + (n % 12) + ' mo';
  put('n0', yrs(a)); put('n1', yrs(c)); put('s', $$(ia - ic)); }`));

  A('refinance', 'money', 'Refinance Break-Even', 'repeat', '#4338ca', 'Pays for itself in 31 months.',
    'How many months until a refinance’s closing costs are paid back by the lower payment.',
    'refinance break even mortgage closing costs lower rate months savings',
    calc('refinance', 'Refinance Break-Even', '',
      f('b', 'Loan balance ($)', 300000) + f('r0', 'Current rate (%)', 7.25) + f('r1', 'New rate (%)', 6.25) + f('y', 'New term (years)', 30) + f('y0', 'Years left now', 28) + f('c', 'Closing costs ($)', 6000),
      R('p0', 'Payment now') + R('p1', 'New payment') + R('sv', 'Saved a month') + M('be', 'Break-even'),
      pmt + `function go() { const p0 = pmt(v('b'), v('r0'), v('y0') * 12), p1 = pmt(v('b'), v('r1'), v('y') * 12), sv = p0 - p1;
  put('p0', $$(p0)); put('p1', $$(p1)); put('sv', $$(sv)); put('be', sv > 0 ? Math.ceil(v('c') / sv) + ' months' : 'Never'); }`));

  A('homeequity', 'money', 'Home Equity', 'key', '#7c5a3a', '$180,000 is yours.',
    'How much of your home you own: its value minus what you still owe, and how much you might borrow against it.',
    'home equity value owed mortgage balance heloc borrow ltv',
    calc('homeequity', 'Home Equity', '',
      f('v', 'Home value ($)', 450000) + f('b', 'Mortgage owed ($)', 270000),
      R('pc', 'You own') + R('heloc', 'Could borrow (to 80%)') + M('e', 'Equity'),
      `function go() { const e = v('v') - v('b'); put('e', $$(e)); put('pc', v('v') ? num(e / v('v') * 100, 0) + '%' : '–'); put('heloc', $$(Math.max(0, v('v') * 0.8 - v('b')))); }`));

  A('closingcosts', 'money', 'Closing Costs', 'file-text', '#b45309', 'Bring about $92,000 to closing.',
    'A rough estimate of the cash you need to buy a home: down payment plus closing costs (usually 2 to 5% of the price).',
    'closing costs home buying cash to close down payment estimate fees',
    calc('closingcosts', 'Closing Costs', 'Ask your lender for the real figure.',
      f('p', 'Home price ($)', 400000) + f('dp', 'Down payment (%)', 20) + f('c', 'Closing costs (%)', 3),
      R('d', 'Down payment') + R('cc', 'Closing costs') + M('t', 'Cash to close'),
      `function go() { const d = v('p') * v('dp') / 100, cc = v('p') * v('c') / 100; put('d', $$(d)); put('cc', $$(cc)); put('t', $$(d + cc)); }`));

  A('propertytax', 'money', 'Property Tax', 'house', '#23201b', '$5,600 a year, $467 a month.',
    'Yearly and monthly property tax from the assessed value and your local rate.',
    'property tax calculator assessed value rate mill monthly yearly',
    calc('propertytax', 'Property Tax', '',
      f('v', 'Assessed value ($)', 350000) + f('r', 'Tax rate (%)', 1.6),
      R('m', 'A month') + M('y', 'A year'),
      `function go() { const y = v('v') * v('r') / 100; put('y', $$(y)); put('m', $$(y / 12)); }`));

  A('commission', 'money', 'Commission', 'coins', '#ca8a04', '5% of $12,000 is $600.',
    'Commission on a sale, with an optional base pay added.',
    'commission calculator sales percent earnings base pay',
    calc('commission', 'Commission', '',
      f('s', 'Sales ($)', 12000) + f('r', 'Commission (%)', 5) + f('b', 'Base pay ($)', 0, undefined, true),
      R('c', 'Commission') + M('t', 'Total pay'),
      `function go() { const c = v('s') * v('r') / 100; put('c', $$(c)); put('t', $$(c + v('b'))); }`));

  A('doublediscount', 'money', 'Double Discount', 'tag', '#d93f4c', '30% then 20% off is 44% off.',
    'What you pay when one discount stacks on another, like 30% off plus an extra 20% at the till.',
    'double discount stacked coupon extra percent off sale price calculator',
    calc('doublediscount', 'Double Discount', 'The second discount comes off the already-reduced price.',
      f('p', 'Price ($)', 80) + f('a', 'First discount (%)', 30) + f('b', 'Extra discount (%)', 20),
      R('t', 'Total discount') + R('sv', 'You save') + M('pay', 'You pay'),
      `function go() { const pay = v('p') * (1 - v('a') / 100) * (1 - v('b') / 100); put('pay', $$(pay)); put('sv', $$(v('p') - pay)); put('t', v('p') ? num((1 - pay / v('p')) * 100) + '% off' : '–'); }`));

  A('habitcost', 'money', 'Cost of a Habit', 'coffee', '#7c5a3a', '$5 a day is $1,825 a year.',
    'What a small daily or weekly spend adds up to over a year, and over ten.',
    'cost of a habit daily coffee latte factor yearly add up spending',
    calc('habitcost', 'Cost of a Habit', '',
      f('a', 'Each time ($)', 5) + f('n', 'Times a week', 5),
      R('m', 'A month') + R('ten', 'In 10 years') + M('y', 'A year'),
      `function go() { const y = v('a') * v('n') * 52; put('y', $$(y)); put('m', $$(y / 12)); put('ten', $$(y * 10)); }`));

  A('carcost', 'money', 'True Cost of a Car', 'car', '#d93f4c', '$742 a month, all in.',
    'The full monthly cost of owning a car: payment, insurance, gas, upkeep and parking.',
    'true cost of car ownership monthly payment insurance gas maintenance parking',
    calc('carcost', 'True Cost of a Car', '',
      f('p', 'Car payment ($/mo)', 450) + f('i', 'Insurance ($/mo)', 140) + f('mi', 'Miles a month', 1000) + f('mpg', 'MPG', 28) + f('g', 'Gas ($/gal)', 3.4) + f('m', 'Upkeep ($/yr)', 900) + f('pk', 'Parking and tolls ($/mo)', 0, undefined, true),
      R('gas', 'Gas a month') + R('yr', 'A year') + M('t', 'A month, all in'),
      `function go() { const gas = v('mi') / Math.max(1, v('mpg')) * v('g'), t = v('p') + v('i') + gas + v('m') / 12 + v('pk'); put('gas', $$(gas)); put('t', $$(t)); put('yr', $$(t * 12)); }`));

  A('selfemploytax', 'money', 'Tax Set-Aside', 'piggy-bank', '#3f7d3a', 'Put $1,050 aside for tax.',
    'How much of each freelance payment to set aside for taxes. Many people save 25 to 30%.',
    'self employed tax set aside freelance 1099 save for taxes percent quarterly',
    calc('selfemploytax', 'Tax Set-Aside', 'Ask a tax pro for your real rate.',
      f('a', 'Payment ($)', 3500) + f('r', 'Set aside (%)', 30),
      R('k', 'Yours to spend') + M('t', 'Set aside for tax'),
      `function go() { const t = v('a') * v('r') / 100; put('t', $$(t)); put('k', $$(v('a') - t)); }`));

  A('paysplit', 'money', 'Paycheck Split', 'wallet', '#0f8a7e', '$300 to savings, $150 to fun.',
    'Split each paycheck into bills, savings and spending by percentages you choose.',
    'paycheck split percentages savings bills spending allocate direct deposit',
    calc('paysplit', 'Paycheck Split', '',
      f('p', 'Paycheck ($)', 2000) + f('b', 'Bills (%)', 55) + f('s', 'Savings (%)', 15) + f('g', 'Giving (%)', 5),
      R('bb', 'Bills') + R('ss', 'Savings') + R('gg', 'Giving') + M('f', 'Left to spend'),
      `function go() { const p = v('p'); put('bb', $$(p * v('b') / 100)); put('ss', $$(p * v('s') / 100)); put('gg', $$(p * v('g') / 100)); put('f', $$(p * (1 - (v('b') + v('s') + v('g')) / 100))); }`));

  A('savespendgive', 'money', 'Save, Spend, Give', 'piggy-bank', '#c2417a', '$10: $5 spend, $4 save, $1 give.',
    'Help kids split money they get into spend, save and give jars.',
    'save spend give kids money jars allowance split teach',
    calc('savespendgive', 'Save, Spend, Give', 'A good habit to start young.',
      f('a', 'Money in ($)', 10) + f('s', 'Save (%)', 40) + f('g', 'Give (%)', 10),
      R('sv', 'Save jar') + R('gv', 'Give jar') + M('sp', 'Spend jar'),
      `function go() { const a = v('a'); put('sv', $$(a * v('s') / 100)); put('gv', $$(a * v('g') / 100)); put('sp', $$(a * (1 - (v('s') + v('g')) / 100))); }`));

  A('collegesavings', 'money', 'College Savings', 'graduation-cap', '#4338ca', '$200 a month grows to $77,000.',
    'What saving a monthly amount for college could grow to by the time a child turns 18.',
    'college savings 529 education fund monthly growth kids tuition',
    calc('collegesavings', 'College Savings', 'Growth is a guess, not a promise.',
      f('m', 'Monthly saving ($)', 200) + f('y', 'Years until college', 18) + f('r', 'Yearly growth (%)', 6) + f('s', 'Saved already ($)', 0),
      R('in', 'You put in') + M('t', 'Could grow to'),
      `function go() { const r = v('r') / 100 / 12, n = v('y') * 12; const t = v('s') * Math.pow(1 + r, n) + (r ? v('m') * (Math.pow(1 + r, n) - 1) / r : v('m') * n); put('t', $$(t)); put('in', $$(v('s') + v('m') * n)); }`));

  A('cardfee', 'money', 'Card Fee Worth It?', 'credit-card', '#6550e8', 'You’d earn $140 more than the fee.',
    'Is a credit card’s annual fee worth it? Compare the rewards you’d earn with the fee.',
    'credit card annual fee worth it rewards cashback points compare',
    calc('cardfee', 'Card Fee Worth It?', '',
      f('s', 'Spend a year on it ($)', 20000) + f('r', 'Reward rate (%)', 2) + f('c', 'Credits and perks you’d use ($)', 100) + f('f', 'Annual fee ($)', 95) + f('alt', 'No-fee card rate (%)', 1.5, undefined, true),
      R('e', 'You’d earn') + R('nf', 'No-fee card would earn') + M('d', 'Verdict'),
      `function go() { const e = v('s') * v('r') / 100 + v('c') - v('f'), nf = v('s') * v('alt') / 100; put('e', $$(e) + ' after fee'); put('nf', $$(nf)); put('d', e > nf ? 'Worth it, +' + $$(e - nf) : 'Not worth it, −' + $$(nf - e)); }`));

  A('dailylimit', 'money', 'Daily Spending Limit', 'wallet', '#ea7a24', '$23 a day until payday.',
    'How much you can spend each day until payday with the money left.',
    'daily spending limit money left until payday per day budget',
    calc('dailylimit', 'Daily Spending Limit', '',
      f('m', 'Money left ($)', 320) + f('b', 'Bills still to pay ($)', 0) + f('d', 'Days until payday', 14),
      R('w', 'A week') + M('a', 'A day'),
      `function go() { const a = (v('m') - v('b')) / Math.max(1, v('d')); put('a', $$(a)); put('w', $$(a * 7)); }`));

  A('mealcost', 'money', 'Meal Cost', 'utensils', '#3f7d3a', '$2.40 a serving.',
    'What a home-cooked meal costs per serving, from the cost of the ingredients.',
    'meal cost per serving recipe ingredients price home cooked',
    calc('mealcost', 'Meal Cost', 'Add up what you used, not what you bought.',
      f('c', 'Ingredients used ($)', 14.4) + f('s', 'Servings', 6),
      R('t', 'Takeout for the same') + M('p', 'Per serving'),
      `function go() { const p = v('c') / Math.max(1, v('s')); put('p', $$(p)); put('t', 'about ' + $$(v('s') * 15)); }`));

  A('sitterpay', 'money', 'Babysitter Pay', 'baby', '#c2417a', '4½ hours, 2 kids: $99.',
    'What to pay the babysitter for the hours and number of kids, with the time worked out for you.',
    'babysitter pay calculator hours rate kids sitter how much',
    calc('sitterpay', 'Babysitter Pay', '',
      f('s', 'Start (hour, 24 h)', 18) + f('e', 'End (hour, 24 h)', 22.5) + f('r', 'Rate ($/hour)', 20) + f('k', 'Extra per extra kid ($/hour)', 2) + f('n', 'Kids', 2, undefined, true),
      R('h', 'Hours') + M('p', 'Pay'),
      `function go() { let h = v('e') - v('s'); if (h < 0) h += 24; put('h', num(h, 2)); put('p', $$(h * (v('r') + v('k') * Math.max(0, v('n') - 1)))); }`));

  A('mileagereimb', 'money', 'Mileage Claim', 'car', '#0e7490', '182 miles: $127.40.',
    'Work out a mileage claim from the miles you drove and the rate per mile. Check this year’s official rate.',
    'mileage reimbursement claim rate per mile work travel irs',
    calc('mileagereimb', 'Mileage Claim', 'Enter this year’s rate from your employer or the IRS.',
      f('mi', 'Miles', 182) + f('r', 'Rate ($ per mile)', 0.7),
      M('c', 'Claim'),
      `function go() { put('c', $$(v('mi') * v('r'))); }`));

  A('homeoffice', 'money', 'Home Office Deduction', 'briefcase', '#4338ca', '200 sq ft: $1,000.',
    'The US simplified home office deduction: $5 per square foot, up to 300 square feet. Ask a tax pro if it applies to you.',
    'home office deduction simplified method square feet tax self employed',
    calc('homeoffice', 'Home Office Deduction', 'US simplified method.',
      f('s', 'Office size (sq ft)', 200, undefined, true),
      M('d', 'Deduction'),
      `function go() { put('d', $$(Math.min(300, v('s')) * 5)); }`));

  A('lifeinsurance', 'money', 'Life Insurance Need', 'umbrella', '#0f8a7e', 'Roughly $850,000 of cover.',
    'A rough guide to how much life insurance a family needs: income for some years, plus debts and college, minus savings.',
    'life insurance how much coverage need calculator income debts family',
    calc('lifeinsurance', 'Life Insurance Need', 'A rule of thumb, not advice.',
      f('i', 'Yearly income ($)', 70000) + f('y', 'Years to replace', 10) + f('d', 'Debts incl. mortgage ($)', 250000) + f('c', 'College and other costs ($)', 100000) + f('s', 'Savings and existing cover ($)', 200000),
      M('n', 'Cover needed'),
      `function go() { put('n', $$(Math.max(0, v('i') * v('y') + v('d') + v('c') - v('s')))); }`));

  A('avgcost', 'money', 'Average Share Cost', 'chart-line', '#2f6fe4', 'Average cost: $41.20 a share.',
    'Your average cost per share after buying at different prices.',
    'average cost per share stock buys dollar cost averaging cost basis',
    calc('avgcost', 'Average Share Cost', '',
      f('a1', 'Shares, buy 1', 10) + f('p1', 'Price, buy 1 ($)', 45) + f('a2', 'Shares, buy 2', 10) + f('p2', 'Price, buy 2 ($)', 38) + f('a3', 'Shares, buy 3', 5) + f('p3', 'Price, buy 3 ($)', 40),
      R('sh', 'Shares') + R('tot', 'Total paid') + M('avg', 'Average cost'),
      `function go() { const sh = v('a1') + v('a2') + v('a3'), tot = v('a1') * v('p1') + v('a2') * v('p2') + v('a3') * v('p3'); put('sh', num(sh, 4)); put('tot', $$(tot)); put('avg', sh ? $$(tot / sh) : '–'); }`));

  A('dividend', 'money', 'Dividend Income', 'coins', '#3f7d3a', '$1,800 a year.',
    'Yearly and monthly income from dividends, from the amount invested and the yield.',
    'dividend income yield calculator yearly monthly stocks payout',
    calc('dividend', 'Dividend Income', '',
      f('a', 'Invested ($)', 50000) + f('y', 'Yield (%)', 3.6),
      R('m', 'A month') + M('yr', 'A year'),
      `function go() { const y = v('a') * v('y') / 100; put('yr', $$(y)); put('m', $$(y / 12)); }`));

  A('gainloss', 'money', 'Gain or Loss', 'chart-bar', '#d93f4c', 'Up 18%, $540.',
    'How much you made or lost on something you sold, in dollars and percent.',
    'gain loss percent profit investment return sold bought calculator',
    calc('gainloss', 'Gain or Loss', '',
      f('b', 'Paid ($)', 3000) + f('s', 'Worth now or sold for ($)', 3540),
      R('d', 'Dollars') + M('p', 'Percent'),
      `function go() { const d = v('s') - v('b'); put('d', (d >= 0 ? '+' : '') + $$(d)); put('p', v('b') ? (d >= 0 ? '+' : '') + num(d / v('b') * 100) + '%' : '–'); }`));

  A('utilization', 'money', 'Card Utilization', 'gauge', '#6550e8', '24% used. Under 30% is good.',
    'How much of your credit card limits you’re using. Keeping it under 30% helps your credit score.',
    'credit utilization ratio card balance limit percent score',
    calc('utilization', 'Card Utilization', 'Under 30% is good, under 10% is great.',
      f('b', 'Total balances ($)', 2400) + f('l', 'Total limits ($)', 10000),
      R('to30', 'Pay down to reach 30%') + M('u', 'Used'),
      `function go() { const u = v('l') ? v('b') / v('l') * 100 : 0; put('u', num(u, 0) + '%'); put('to30', $$(Math.max(0, v('b') - v('l') * 0.3))); }`));

  A('match401k', 'money', 'Employer Match', 'briefcase', '#0e7490', 'Put in 6% to get the full match.',
    'How much free money your employer’s retirement match adds, and what to contribute to get all of it.',
    '401k match employer contribution free money percent salary retirement',
    calc('match401k', 'Employer Match', '',
      f('s', 'Salary ($)', 60000) + f('c', 'You put in (%)', 4) + f('m', 'They match (%)', 50) + f('u', 'Up to (% of pay)', 6),
      R('y', 'You put in') + R('mx', 'Most you could get') + M('t', 'They add'),
      `function go() { const t = v('s') * Math.min(v('c'), v('u')) / 100 * v('m') / 100; put('y', $$(v('s') * v('c') / 100)); put('t', $$(t) + ' a year'); put('mx', $$(v('s') * v('u') / 100 * v('m') / 100) + ' (put in ' + v('u') + '%)'); }`));

  A('joboffer', 'money', 'Job Offer Compare', 'briefcase', '#ea7a24', 'Offer B is worth $6,200 more.',
    'Compare two job offers on salary, bonus, retirement match, insurance cost and commute.',
    'job offer compare salary bonus benefits commute total compensation',
    calc('joboffer', 'Job Offer Compare', 'Per year.',
      f('sa', 'A: salary ($)', 70000) + f('sb', 'B: salary ($)', 75000) + f('ba', 'A: bonus + match ($)', 5000) + f('bb', 'B: bonus + match ($)', 3000) + f('ia', 'A: your insurance cost ($)', 2400) + f('ib', 'B: your insurance cost ($)', 1200) + f('ca', 'A: commute cost ($)', 2000) + f('cb', 'B: commute cost ($)', 600),
      R('a', 'Offer A') + R('b', 'Offer B') + M('w', 'Better'),
      `function go() { const a = v('sa') + v('ba') - v('ia') - v('ca'), b = v('sb') + v('bb') - v('ib') - v('cb'); put('a', $$(a)); put('b', $$(b)); put('w', a === b ? 'Even' : (a > b ? 'A, by ' : 'B, by ') + $$(Math.abs(a - b))); }`));

  A('hoursofwork', 'money', 'Hours of Work', 'hourglass', '#b45309', 'Those shoes cost 6 hours of work.',
    'See what something costs in hours of your work, after tax. A good check before a big buy.',
    'hours of work cost worth it price wage after tax time value purchase',
    calc('hoursofwork', 'Hours of Work', '',
      f('p', 'Price ($)', 150) + f('w', 'Your pay ($/hour)', 30) + f('t', 'Tax (%)', 20),
      R('net', 'You keep an hour') + M('h', 'Hours of work'),
      `function go() { const net = v('w') * (1 - v('t') / 100); put('net', $$(net)); put('h', net ? num(v('p') / net) + ' hours' : '–'); }`));

  A('dti', 'money', 'Debt-to-Income', 'scale', '#4338ca', '28%: lenders like under 36%.',
    'Your debt-to-income ratio: monthly debt payments divided by monthly income before tax. Lenders use it for loans.',
    'debt to income ratio dti mortgage loan approval monthly payments',
    calc('dti', 'Debt-to-Income', 'Many lenders want 36% or less.',
      f('i', 'Monthly income before tax ($)', 6000) + f('d', 'Monthly debt payments ($)', 1680),
      M('r', 'Debt-to-income'),
      `function go() { const r = v('i') ? v('d') / v('i') * 100 : 0; put('r', num(r, 0) + '%' + (r <= 36 ? ' · good' : r <= 43 ? ' · borderline' : ' · high')); }`));

  A('savingsrate', 'money', 'Savings Rate', 'piggy-bank', '#3f7d3a', 'You save 14% of what you earn.',
    'What share of your take-home pay you save each month.',
    'savings rate percent income saved monthly how much save',
    calc('savingsrate', 'Savings Rate', '15% or more is a strong goal.',
      f('i', 'Take-home a month ($)', 4500) + f('s', 'Saved a month ($)', 630),
      R('y', 'Saved a year') + M('r', 'Savings rate'),
      `function go() { put('r', v('i') ? num(v('s') / v('i') * 100, 0) + '%' : '–'); put('y', $$(v('s') * 12)); }`));

  A('takehome', 'money', 'Take-Home Pay', 'wallet', '#0f8a7e', '$65,000 is about $4,100 a month.',
    'A rough take-home pay from a salary, using your own all-in tax rate. Check a pay stub for the real number.',
    'take home pay net salary after tax monthly paycheck estimate',
    calc('takehome', 'Take-Home Pay', 'Rough: use your own tax rate.',
      f('s', 'Salary ($/yr)', 65000) + f('t', 'All taxes (%)', 24) + f('d', 'Other deductions ($/mo)', 200) + f('p', 'Paid', '', o([['12', 'Monthly'], ['26', 'Every 2 weeks'], ['24', 'Twice a month'], ['52', 'Weekly']])),
      R('m', 'A month') + M('c', 'Each paycheck'),
      `function go() { const y = v('s') * (1 - v('t') / 100) - v('d') * 12; put('m', $$(y / 12)); put('c', $$(y / +$('p').value)); }`));

  return list;
}
