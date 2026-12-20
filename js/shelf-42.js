// Shelf, part forty-two: money (more calculators, and balances over time).
import { kit, Z } from './kit2.js';
import { f, o, R, M } from './kit.js';

export function shelf42(doc) {
  const { list, N, K } = kit(doc, 'money');

  K('sellingfees', 'Selling Fees', 'tag', Z.o, 'Sold for $40, you keep $33.', 'What you keep after a marketplace takes its cut and shipping.',
    'Check your site’s current fees.', f('p', 'Sale price ($)', 40) + f('pc', 'Fee (%)', 13) + f('fx', 'Fixed fee ($)', 0.3) + f('s', 'Shipping you pay ($)', 0) + f('c', 'What it cost you ($)', 0),
    R('fees', 'Fees') + R('pr', 'Profit') + M('k', 'You keep'), `function go() { const fees = v('p') * v('pc') / 100 + v('fx'), k = v('p') - fees - v('s'); put('fees', $$(fees)); put('k', $$(k)); put('pr', $$(k - v('c'))); }`);
  K('pricetocharge', 'Price to Charge', 'tag', Z.g, 'To net $50, list at $58.', 'What to list something at so you take home the amount you want after fees.',
    '', f('n', 'Want to keep ($)', 50) + f('pc', 'Fee (%)', 13) + f('fx', 'Fixed fee ($)', 0.3),
    M('p', 'List at'), `function go() { const p = (v('n') + v('fx')) / (1 - v('pc') / 100); put('p', $$(Math.ceil(p * 100) / 100)); }`);
  K('latefee', 'Late Fee', 'clock', Z.r, '30 days late: $25 fee.', 'Work out a late fee on an unpaid invoice or rent.',
    '', f('a', 'Amount due ($)', 1250) + f('t', 'Fee type', 'p', o([['p', 'Percent a month'], ['f', 'Flat fee']])) + f('r', 'Rate (%) or flat fee ($)', 1.5) + f('d', 'Days late', 30),
    M('fee', 'Late fee'), `function go() { put('fee', $$($('t').value === 'f' ? v('r') : v('a') * v('r') / 100 * v('d') / 30)); }`);
  K('rentincrease', 'Rent Increase', 'house', Z.am, '$1,800 → $1,950: up 8.3%.', 'How big a rent increase is, in percent and per year.',
    '', f('o', 'Old rent ($)', 1800) + f('n', 'New rent ($)', 1950),
    R('m', 'More a month') + R('y', 'More a year') + M('pc', 'Increase'), `function go() { const d = v('n') - v('o'); put('m', $$(d)); put('y', $$(d * 12)); put('pc', v('o') ? num(d / v('o') * 100) + '%' : '–'); }`);
  K('allowanceage', 'Allowance by Age', 'piggy-bank', Z.p, 'Age 8: $8 a week.', 'A common rule: $1 a week per year of age. Adjust to suit your family.',
    '', f('a', 'Child’s age', 8) + f('r', 'Per year of age ($)', 1) + f('s', 'Saving share (%)', 20),
    R('sv', 'To save') + R('sp', 'To spend') + M('w', 'A week'), `function go() { const w = v('a') * v('r'); put('w', $$(w)); put('sv', $$(w * v('s') / 100)); put('sp', $$(w * (1 - v('s') / 100))); }`);
  K('costperguest', 'Cost per Guest', 'users', Z.p, '$22,000 for 100: $220 each.', 'What a wedding or party costs per person, and what cutting guests saves.',
    '', f('t', 'Total budget ($)', 22000) + f('g', 'Guests', 100) + f('c', 'Guests to cut', 10),
    R('fixed', 'Saving if you cut (about 60% is per head)') + M('pp', 'Per guest'), `function go() { const pp = v('g') ? v('t') / v('g') : 0; put('pp', $$(pp)); put('fixed', $$(pp * 0.6 * v('c'))); }`);
  K('payperiod', 'Pay Period Converter', 'calendar', Z.b, '$2,000 biweekly = $4,333 a month.', 'Convert pay between weekly, biweekly, twice monthly, monthly and yearly.',
    '', f('a', 'Amount ($)', 2000) + f('p', 'Paid', '26', o([['52', 'Weekly'], ['26', 'Every two weeks'], ['24', 'Twice a month'], ['12', 'Monthly'], ['1', 'Yearly']])),
    R('w', 'Weekly') + R('b', 'Every two weeks') + R('s', 'Twice a month') + R('m', 'Monthly') + M('y', 'Yearly'),
    `function go() { const y = v('a') * +$('p').value; put('y', $$(y)); put('m', $$(y / 12)); put('s', $$(y / 24)); put('b', $$(y / 26)); put('w', $$(y / 52)); }`);
  K('weeklymoney', 'Weekly Spending Money', 'wallet', Z.g, '$145 a week to spend.', 'What’s left each week after bills and saving.',
    '', f('i', 'Monthly take-home ($)', 4200) + f('b', 'Bills ($/month)', 2600) + f('s', 'Saving ($/month)', 400) + f('g', 'Groceries ($/month)', 600),
    R('m', 'Left a month') + M('w', 'A week'), `function go() { const m = v('i') - v('b') - v('s') - v('g'); put('m', $$(m)); put('w', $$(m * 12 / 52)); }`);
  K('splitincome', 'Split by Income', 'users', Z.v, 'You pay 60%, they pay 40%.', 'Split shared bills fairly in proportion to each person’s income.',
    '', f('a', 'Your income ($)', 60000) + f('b', 'Their income ($)', 40000) + f('c', 'Shared costs ($/month)', 3000, undefined, true),
    R('pa', 'You pay') + R('pb', 'They pay') + M('sh', 'Split'), `function go() { const t = v('a') + v('b'), sa = t ? v('a') / t : 0.5; put('sh', num(sa * 100, 0) + '% / ' + num((1 - sa) * 100, 0) + '%'); put('pa', $$(v('c') * sa)); put('pb', $$(v('c') * (1 - sa))); }`);
  K('tipsperhour', 'Tips per Hour', 'coins', Z.y, '$24 an hour with tips.', 'What you really earn per hour, wage plus tips.',
    '', f('w', 'Hourly wage ($)', 7.25) + f('t', 'Tips this shift ($)', 140) + f('h', 'Hours', 8),
    R('tp', 'Tips per hour') + M('e', 'Total per hour'), `function go() { const tp = v('h') ? v('t') / v('h') : 0; put('tp', $$(tp)); put('e', $$(tp + v('w'))); }`);
  K('leasemiles', 'Lease Mileage', 'car', Z.k, 'On pace for 1,800 miles over: $450.', 'Are you on track with lease miles, and what overage will cost.',
    '', f('a', 'Miles allowed a year', 12000) + f('y', 'Lease years', 3) + f('m', 'Months in', 14) + f('o', 'Odometer miles driven', 16000) + f('c', 'Overage cost ($/mile)', 0.25, undefined, true),
    R('p', 'Projected at lease end') + R('al', 'Allowed in all') + M('x', 'Overage cost'), `function go() { const al = v('a') * v('y'), p = v('m') ? v('o') / v('m') * v('y') * 12 : 0, over = Math.max(0, p - al); put('p', num(p, 0) + ' mi'); put('al', num(al, 0) + ' mi'); put('x', over ? num(over, 0) + ' mi over: ' + $$(over * v('c')) : 'On track'); }`);
  K('rentsqft', 'Rent per Square Foot', 'ruler', Z.br, '$2.25 per sq ft a month.', 'Compare apartments by rent per square foot.',
    '', f('a', 'Rent A ($)', 1800) + f('sa', 'Size A (sq ft)', 800) + f('b', 'Rent B ($)', 2100) + f('sb', 'Size B (sq ft)', 1000),
    R('pa', 'A per sq ft') + R('pb', 'B per sq ft') + M('w', 'Better value'), `function go() { const pa = v('sa') ? v('a') / v('sa') : 0, pb = v('sb') ? v('b') / v('sb') : 0; put('pa', $$(pa)); put('pb', $$(pb)); put('w', pa && pb ? (pa < pb ? 'A' : 'B') : '–'); }`);
  K('costofliving', 'Cost of Living Move', 'map', Z.t, '$80k in Austin ≈ $118k in Boston.', 'What salary you’d need somewhere else to live the same way, using cost-of-living index numbers.',
    'Look up index numbers for both places (100 = average).', f('s', 'Salary now ($)', 80000) + f('a', 'Index where you live', 100) + f('b', 'Index where you’re going', 148),
    M('n', 'Equivalent salary'), `function go() { put('n', v('a') ? $$(v('s') * v('b') / v('a')) : '–'); }`);
  K('whatrate', 'What Rate Am I Paying?', 'calculator', Z.r, '$450 a month on $20,000: 12.4%.', 'Find the interest rate from a loan amount, payment and term.',
    '', f('a', 'Loan amount ($)', 20000) + f('p', 'Monthly payment ($)', 450) + f('n', 'Months', 60),
    R('t', 'Total paid') + M('r', 'Interest rate (APR)'), `function go() { const A = v('a'), P = v('p'), n = v('n'); put('t', $$(P * n)); if (!A || !n || P * n <= A) { put('r', P * n === A ? '0%' : '–'); return; } let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2, p = A * r / (1 - Math.pow(1 + r, -n)); if (p > P) hi = r; else lo = r; } put('r', num(lo * 1200, 2) + '%'); }`);
  K('roi', 'Return on Investment', 'chart-line', Z.g, '$1,000 to $1,350: 35% return.', 'How much an investment gained or lost, in percent.',
    '', f('a', 'Put in ($)', 1000) + f('b', 'Worth now ($)', 1350),
    R('g', 'Gain or loss') + M('r', 'Return'), `function go() { put('g', $$(v('b') - v('a'))); put('r', v('a') ? num((v('b') - v('a')) / v('a') * 100) + '%' : '–'); }`);
  K('cagr', 'Yearly Return (CAGR)', 'chart-line', Z.b, 'Doubled in 8 years: 9.05% a year.', 'The average yearly growth rate between two values.',
    '', f('a', 'Start value ($)', 10000) + f('b', 'End value ($)', 20000) + f('y', 'Years', 8),
    M('r', 'Average yearly return'), `function go() { put('r', v('a') > 0 && v('y') > 0 ? num((Math.pow(v('b') / v('a'), 1 / v('y')) - 1) * 100, 2) + '%' : '–'); }`);
  K('fundfees', 'Fund Fee Cost', 'coins', Z.r, '1% fee costs $94,000 over 30 years.', 'How much a fund’s yearly fee (expense ratio) eats into your savings over time.',
    '', f('p', 'Invested ($)', 100000) + f('g', 'Growth (%)', 7) + f('y', 'Years', 30) + f('a', 'Fee A (%)', 1) + f('b', 'Fee B (%)', 0.05),
    R('va', 'With fee A') + R('vb', 'With fee B') + M('d', 'Fee A costs you'), `function go() { const fv = (fee) => v('p') * Math.pow(1 + (v('g') - fee) / 100, v('y')); const va = fv(v('a')), vb = fv(v('b')); put('va', $$(va)); put('vb', $$(vb)); put('d', $$(vb - va)); }`);
  K('k401paycheck', '401(k) Paycheck Impact', 'wallet', Z.i, 'Saving 6% only drops pay by $69.', 'How much a 401(k) contribution really lowers your take-home pay, since it comes out before tax.',
    'A rough estimate.', f('g', 'Gross pay per check ($)', 3000) + f('c', 'Contribution (%)', 6) + f('t', 'Tax rate on that money (%)', 22) + f('m', 'Employer match (%)', 3),
    R('in', 'Goes into your 401(k)') + R('em', 'Employer adds') + M('dr', 'Take-home drops by'), `function go() { const c = v('g') * v('c') / 100; put('in', $$(c)); put('em', $$(v('g') * Math.min(v('c'), v('m')) / 100)); put('dr', $$(c * (1 - v('t') / 100))); }`);
  K('pretax', 'Price Before Tax', 'tag', Z.y, '$54.00 with 8% tax: $50.00 before.', 'Work back from a total to the price before sales tax.',
    '', f('t', 'Total paid ($)', 54) + f('r', 'Tax rate (%)', 8),
    R('tx', 'Tax') + M('p', 'Before tax'), `function go() { const p = v('t') / (1 + v('r') / 100); put('p', $$(p)); put('tx', $$(v('t') - p)); }`);
  K('billspaycheck', 'Bills per Paycheck', 'receipt', Z.b, 'Set aside $1,240 each payday.', 'How much of each paycheck to set aside so monthly bills are always covered.',
    '', f('b', 'Monthly bills ($)', 2700) + f('p', 'Paid', '26', o([['52', 'Weekly'], ['26', 'Every two weeks'], ['24', 'Twice a month'], ['12', 'Monthly']])),
    M('s', 'Set aside each paycheck'), `function go() { put('s', $$(v('b') * 12 / +$('p').value)); }`);

  N('savingsbalance', 'Savings Balance', 'piggy-bank', Z.g, '$8,450 saved.', 'Log your savings balance now and then and watch it grow.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Note', days: 90 });
  N('totaldebt', 'Total Debt', 'chart-line', Z.r, '$14,200 left, down $3,000.', 'Log what you owe in total each month and watch it shrink.',
    { placeholder: 'Total owed ($)', unit: '', latest: 'Latest total', note: 'Note', days: 90 });
  N('retirementbalance', 'Retirement Balance', 'sun', Z.o, '$62,300 in the 401(k).', 'Track your retirement accounts over time.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Account', days: 365 });
  N('portfolio', 'Portfolio Value', 'chart-bar', Z.b, '$24,800, up 3% this month.', 'Log your investment account value and see the trend.',
    { placeholder: 'Value ($)', unit: '', latest: 'Latest value', note: 'Note', days: 90 });
  N('cardbalance', 'Card Balance', 'credit-card', Z.k, '$1,240 on the card.', 'Track a credit card balance as you pay it down.',
    { placeholder: 'Balance ($)', unit: '', latest: 'Latest balance', note: 'Card', days: 60 });

  return list;
}
