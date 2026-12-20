// Shelf, part forty-one: money (calculators for saving, borrowing and investing).
import { kit, Z } from './kit2.js';
import { f, o, R, M } from './kit.js';

export function shelf41(doc) {
  const { list, K } = kit(doc, 'money');
  const pmt = `const pmt = (P, r, n) => (r ? P * r / (1 - Math.pow(1 + r, -n)) : n ? P / n : 0);`;

  K('simpleinterest', 'Simple Interest', 'calculator', Z.g, '$5,000 at 4% for 3 years: $600.', 'Interest on a sum without compounding, like many personal loans between friends.',
    'Interest = amount × rate × years.', f('p', 'Amount ($)', 5000) + f('r', 'Rate (% a year)', 4) + f('y', 'Years', 3),
    R('i', 'Interest') + M('t', 'Total'), `function go() { const i = v('p') * v('r') / 100 * v('y'); put('i', $$(i)); put('t', $$(v('p') + i)); }`);
  K('apy', 'APR to APY', 'calculator', Z.t, '5% APR monthly = 5.12% APY.', 'Turn a stated rate (APR) into what you really earn or pay in a year (APY).',
    '', f('r', 'APR (%)', 5) + f('n', 'Compounded', '12', o([['1', 'Yearly'], ['4', 'Quarterly'], ['12', 'Monthly'], ['365', 'Daily']])),
    M('a', 'APY'), `function go() { const n = +$('n').value; put('a', num((Math.pow(1 + v('r') / 100 / n, n) - 1) * 100, 3) + '%'); }`);
  K('cdinterest', 'CD Interest', 'piggy-bank', Z.b, '$10,000, 12 months at 4.5%: $459.', 'What a certificate of deposit earns by the time it matures.',
    'Compounded daily, the usual for CDs.', f('p', 'Deposit ($)', 10000) + f('r', 'APY (%)', 4.5) + f('m', 'Term (months)', 12),
    R('e', 'Interest earned') + M('t', 'At maturity'), `function go() { const t = v('p') * Math.pow(1 + v('r') / 100, v('m') / 12); put('e', $$(t - v('p'))); put('t', $$(t)); }`);
  K('balancetransfer', 'Balance Transfer', 'credit-card', Z.r, 'Saves $680 after the 3% fee.', 'Is moving a card balance to a 0% offer worth the fee?',
    'Assumes you pay the same each month.', f('b', 'Balance ($)', 6000) + f('r', 'Current APR (%)', 24) + f('fee', 'Transfer fee (%)', 3) + f('m', 'Months at 0%', 15) + f('p', 'Monthly payment ($)', 400, undefined, true),
    R('ci', 'Interest if you stay') + R('fc', 'Transfer fee') + M('s', 'You save'),
    `function go() { let b = v('b'), ci = 0; const r = v('r') / 1200; for (let i = 0; i < v('m') && b > 0; i++) { const it = b * r; ci += it; b = b + it - v('p'); } const fc = v('b') * v('fee') / 100; put('ci', $$(ci)); put('fc', $$(fc)); put('s', ci > fc ? $$(ci - fc) : 'Not worth it'); }`);
  K('bonustax', 'Bonus After Tax', 'gift', Z.y, '$5,000 bonus: about $3,400 home.', 'Roughly what a bonus leaves after US withholding (22% federal flat rate, plus FICA and state).',
    'An estimate; your refund may differ.', f('b', 'Bonus ($)', 5000) + f('s', 'State tax (%)', 5) + f('k', '401(k) from bonus (%)', 0),
    R('fed', 'Federal (22%)') + R('fica', 'Social Security and Medicare') + R('st', 'State') + M('n', 'Take home'),
    `function go() { const b = v('b'), k = b * v('k') / 100, t = b - k, fed = t * 0.22, fica = b * 0.0765, st = t * v('s') / 100; put('fed', $$(fed)); put('fica', $$(fica)); put('st', $$(st)); put('n', $$(b - k - fed - fica - st)); }`);
  K('rothvstrad', 'Roth or Traditional?', 'scale', Z.v, 'Tax now 22%, later 12%: traditional.', 'Compare Roth and traditional retirement savings by your tax rate now and in retirement.',
    'A simple comparison; growth is the same either way.', f('c', 'Yearly saving ($)', 6000) + f('y', 'Years', 30) + f('g', 'Growth (%)', 6) + f('n', 'Tax rate now (%)', 22) + f('l', 'Tax rate in retirement (%)', 15),
    R('r', 'Roth, after tax') + R('t', 'Traditional, after tax') + M('w', 'Better choice'),
    `function go() { const g = v('g') / 100, n = v('y'); const fv = (c) => (g ? c * ((Math.pow(1 + g, n) - 1) / g) : c * n); const roth = fv(v('c') * (1 - v('n') / 100)), trad = fv(v('c')) * (1 - v('l') / 100); put('r', $$(roth)); put('t', $$(trad)); put('w', Math.abs(roth - trad) < 1 ? 'About the same' : roth > trad ? 'Roth' : 'Traditional'); }`);
  K('fourpercent', 'The 4% Rule', 'chart-line', Z.g, '$40,000 a year needs $1 million.', 'How much you’d need saved to live on a yearly amount, using the 4% guideline.',
    'A rule of thumb, not a promise.', f('s', 'Yearly spending in retirement ($)', 40000) + f('o', 'Other income, e.g. pension ($/yr)', 0) + f('r', 'Withdrawal rate (%)', 4),
    R('n', 'Needed from savings each year') + M('t', 'Savings target'), `function go() { const n = Math.max(0, v('s') - v('o')); put('n', $$(n)); put('t', v('r') ? $$(n / (v('r') / 100)) : '–'); }`);
  K('coastfire', 'Coast to Retirement', 'sun', Z.o, 'You could stop saving at $180,000.', 'How much you need saved now so growth alone reaches your retirement goal.',
    '', f('g', 'Retirement goal ($)', 1000000) + f('y', 'Years until retirement', 30) + f('r', 'Growth after inflation (%)', 5) + f('h', 'Saved now ($)', 150000),
    R('n', 'Needed today') + M('a', 'Are you there?'), `function go() { const n = v('g') / Math.pow(1 + v('r') / 100, v('y')); put('n', $$(n)); put('a', v('h') >= n ? 'Yes, you can coast' : $$(n - v('h')) + ' to go'); }`);
  K('monthlyvsyearly', 'Monthly vs Yearly Plan', 'repeat', Z.b, 'Yearly saves $24 (17%).', 'Is paying yearly for a subscription cheaper than monthly?',
    '', f('m', 'Monthly price ($)', 11.99) + f('y', 'Yearly price ($)', 119.99),
    R('mm', 'Monthly × 12') + R('be', 'Break-even') + M('s', 'Yearly saves'), `function go() { const mm = v('m') * 12; put('mm', $$(mm)); put('s', $$(mm - v('y')) + (mm ? ' (' + num((mm - v('y')) / mm * 100, 0) + '%)' : '')); put('be', v('m') ? num(v('y') / v('m'), 1) + ' months' : '–'); }`);
  K('coffeevscafe', 'Coffee at Home vs Café', 'coffee', Z.br, 'Home brewing saves $1,300 a year.', 'What café coffee costs over a year compared with making it at home.',
    '', f('c', 'Café drink ($)', 5.5) + f('h', 'Home cup ($)', 0.6) + f('n', 'Cups a week', 5),
    R('cy', 'Café a year') + R('hy', 'Home a year') + M('s', 'Saved a year'), `function go() { const cy = v('c') * v('n') * 52, hy = v('h') * v('n') * 52; put('cy', $$(cy)); put('hy', $$(hy)); put('s', $$(cy - hy)); }`);
  K('packedlunch', 'Packed Lunch Savings', 'utensils', Z.g, '$2,100 saved a year.', 'Money saved by bringing lunch instead of buying it.',
    '', f('b', 'Bought lunch ($)', 13) + f('p', 'Packed lunch ($)', 4) + f('d', 'Days a week', 5),
    R('w', 'Saved a week') + M('y', 'Saved a year'), `function go() { const w = (v('b') - v('p')) * v('d'); put('w', $$(w)); put('y', $$(w * 48)); }`);
  K('childcareworth', 'Is Working Worth Childcare?', 'baby', Z.p, '$1,150 a month left after childcare.', 'What’s left of a paycheck after childcare and work costs.',
    'Money isn’t the only reason to work; this just shows the numbers.', f('p', 'Take-home pay ($/month)', 3200) + f('c', 'Childcare ($/month)', 1700) + f('w', 'Commute and work costs ($/month)', 350),
    R('h', 'Per hour (160 h a month)') + M('l', 'Left each month'), `function go() { const l = v('p') - v('c') - v('w'); put('l', $$(l)); put('h', $$(l / 160)); }`);
  K('downpayment', 'Down Payment Saving', 'house', Z.am, '20% of $350,000: 4 years at $1,500.', 'How long to save a down payment, and how much a month.',
    '', f('h', 'Home price ($)', 350000) + f('pc', 'Down payment (%)', 20) + f('s', 'Saved so far ($)', 10000) + f('m', 'Saving a month ($)', 1500),
    R('t', 'Down payment') + R('l', 'Still needed') + M('y', 'Time to go'), `function go() { const t = v('h') * v('pc') / 100, l = Math.max(0, t - v('s')), mo = v('m') ? Math.ceil(l / v('m')) : 0; put('t', $$(t)); put('l', $$(l)); put('y', v('m') ? Math.floor(mo / 12) + ' yr ' + (mo % 12) + ' mo' : '–'); }`);
  K('pmi', 'PMI Estimate', 'house', Z.k, 'About $150 a month until 20% equity.', 'Rough private mortgage insurance cost when you put down less than 20%.',
    'PMI is usually 0.3% to 1.5% of the loan a year.', f('h', 'Home price ($)', 350000) + f('d', 'Down payment ($)', 35000) + f('r', 'PMI rate (% a year)', 0.6),
    R('l', 'Loan') + R('ltv', 'Loan-to-value') + M('m', 'PMI a month'), `function go() { const l = v('h') - v('d'), ltv = v('h') ? l / v('h') * 100 : 0; put('l', $$(l)); put('ltv', num(ltv) + '%'); put('m', ltv > 80 ? $$(l * v('r') / 100 / 12) : 'None needed'); }`);
  K('howmuchhouse', 'How Much House?', 'house', Z.g, 'About $380,000 on $100k income.', 'A rough home price you can afford, using the 28% guideline.',
    'Housing costs at 28% of gross income. A guideline only.', f('i', 'Household income ($/yr)', 100000) + f('d', 'Down payment ($)', 50000) + f('r', 'Mortgage rate (%)', 6.5) + f('t', 'Tax and insurance ($/month)', 450) + f('debt', 'Other debt payments ($/month)', 300, undefined, true),
    R('m', 'Monthly housing budget') + M('h', 'Home price'), pmt + `
function go() { const m = Math.min(v('i') / 12 * 0.28, v('i') / 12 * 0.36 - v('debt')), p = Math.max(0, m - v('t')), r = v('r') / 1200, n = 360; const loan = r ? p * (1 - Math.pow(1 + r, -n)) / r : p * n; put('m', $$(m)); put('h', $$(Math.round((loan + v('d')) / 1000) * 1000)); }`);
  K('mortgagepoints', 'Mortgage Points', 'calculator', Z.i, 'Break even in 5 years.', 'Is buying points to lower your rate worth it?',
    'One point usually costs 1% of the loan.', f('l', 'Loan ($)', 300000) + f('r1', 'Rate without points (%)', 6.75) + f('r2', 'Rate with points (%)', 6.5) + f('p', 'Points', 1),
    R('c', 'Cost of points') + R('s', 'Monthly saving') + M('b', 'Break-even'), pmt + `
function go() { const c = v('l') * v('p') / 100, s = pmt(v('l'), v('r1') / 1200, 360) - pmt(v('l'), v('r2') / 1200, 360); put('c', $$(c)); put('s', $$(s)); put('b', s > 0 ? num(c / s / 12, 1) + ' years' : '–'); }`);
  K('compareloans', 'Compare Two Loans', 'scale', Z.b, 'Loan B costs $1,900 less.', 'Compare two loan offers by monthly payment and total cost.',
    '', f('a', 'Amount ($)', 25000) + f('fa', 'Loan A fees ($)', 0) + f('ra', 'Loan A rate (%)', 7.5) + f('na', 'Loan A months', 60) + f('rb', 'Loan B rate (%)', 6.9) + f('nb', 'Loan B months', 48) + f('fb', 'Loan B fees ($)', 250, undefined, true),
    R('pa', 'A monthly') + R('ta', 'A total cost') + R('pb', 'B monthly') + R('tb', 'B total cost') + M('w', 'Cheaper overall'), pmt + `
function go() { const pa = pmt(v('a'), v('ra') / 1200, v('na')), pb = pmt(v('a'), v('rb') / 1200, v('nb')), ta = pa * v('na') + v('fa'), tb = pb * v('nb') + v('fb'); put('pa', $$(pa)); put('pb', $$(pb)); put('ta', $$(ta)); put('tb', $$(tb)); put('w', (ta < tb ? 'Loan A by ' : 'Loan B by ') + $$(Math.abs(ta - tb))); }`);
  K('paydayloan', 'Payday Loan Cost', 'zap', Z.r, '$15 per $100 = 391% APR.', 'Shows the real yearly rate of a payday or short-term loan.',
    'These loans are very expensive. Look at alternatives first.', f('a', 'Borrowed ($)', 400) + f('fee', 'Fee ($)', 60) + f('d', 'Days', 14),
    R('per', 'Fee per $100') + M('apr', 'Yearly rate (APR)'), `function go() { put('per', $$(v('a') ? v('fee') / v('a') * 100 : 0)); put('apr', v('a') && v('d') ? num(v('fee') / v('a') * 365 / v('d') * 100, 0) + '%' : '–'); }`);
  K('cardinterest', 'Card Interest This Month', 'credit-card', Z.r, '$2,400 at 24%: $48 this month.', 'Roughly how much interest a credit card balance costs each month.',
    '', f('b', 'Balance ($)', 2400) + f('r', 'APR (%)', 24),
    R('d', 'Per day') + R('y', 'Per year if unpaid') + M('m', 'This month'), `function go() { const d = v('b') * v('r') / 100 / 365; put('d', $$(d)); put('m', $$(d * 30)); put('y', $$(v('b') * v('r') / 100)); }`);
  K('carpayment', 'Car Payment', 'car', Z.k, '$32,000 car: $590 a month.', 'Monthly payment for a car with trade-in, down payment and sales tax.',
    '', f('p', 'Car price ($)', 32000) + f('t', 'Trade-in ($)', 5000) + f('d', 'Down payment ($)', 3000) + f('tx', 'Sales tax (%)', 6) + f('r', 'Rate (%)', 6.9) + f('n', 'Months', 60),
    R('l', 'Amount financed') + R('i', 'Total interest') + M('m', 'Monthly payment'), pmt + `
function go() { const l = Math.max(0, (v('p') - v('t')) * (1 + v('tx') / 100) - v('d')), m = pmt(l, v('r') / 1200, v('n')); put('l', $$(l)); put('m', $$(m)); put('i', $$(m * v('n') - l)); }`);
  K('lumpsum', 'Lump Sum or Payments?', 'coins', Z.y, 'Payments worth $92,000 today.', 'Compare a lump sum now with a series of payments, at a chosen growth rate.',
    'Today’s value of the payments, if you could earn this rate instead.', f('l', 'Lump sum now ($)', 85000) + f('p', 'Payment each year ($)', 10000) + f('n', 'Years of payments', 12) + f('r', 'Rate you could earn (%)', 5),
    R('pv', 'Payments worth today') + M('b', 'Better deal'), `function go() { const r = v('r') / 100, pv = r ? v('p') * (1 - Math.pow(1 + r, -v('n'))) / r : v('p') * v('n'); put('pv', $$(pv)); put('b', pv > v('l') ? 'Payments' : 'Lump sum'); }`);

  return list;
}
