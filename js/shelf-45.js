// Shelf, part forty-five: money (more calculators, lists and plain-English guides).
import { kit, Z } from './kit2.js';
import { D, f, o, R, M } from './kit.js';

export function shelf45(doc) {
  const { list, L, G, P, K } = kit(doc, 'money');

  K('invoicetotal', 'Invoice Total', 'receipt', Z.i, '12 hours at $75 + expenses: $960.', 'Add up an invoice: hours, rate, expenses and tax.',
    '', f('h', 'Hours', 12) + f('r', 'Rate ($/h)', 75) + f('e', 'Expenses ($)', 60) + f('t', 'Tax (%)', 0) + f('dsc', 'Discount ($)', 0, undefined, true),
    R('lab', 'Labour') + R('tx', 'Tax') + M('tot', 'Invoice total'), `function go() { const lab = v('h') * v('r'), sub = lab + v('e') - v('dsc'), tx = sub * v('t') / 100; put('lab', $$(lab)); put('tx', $$(tx)); put('tot', $$(sub + tx)); }`);
  K('networthage', 'Net Worth by Age', 'chart-bar', Z.g, 'Age 40, $90k income: aim for $360k.', 'A common rule of thumb: net worth = age × income ÷ 10. A rough marker only.',
    'Don’t worry if you’re behind; it’s a guideline.', f('a', 'Age', 40) + f('i', 'Yearly income ($)', 90000) + f('n', 'Your net worth ($)', 200000),
    R('t', 'Rule-of-thumb target') + M('d', 'You’re at'), `function go() { const t = v('a') * v('i') / 10; put('t', $$(t)); put('d', t ? num(v('n') / t * 100, 0) + '% of it' : '–'); }`);
  K('retirebyage', 'Retirement Savings by Age', 'sun', Z.o, 'Age 40: 3 times your salary.', 'Common savings milestones as multiples of salary (Fidelity’s guideline).',
    'A guideline; everyone’s path differs.', f('a', 'Age', 40) + f('s', 'Salary ($)', 80000) + f('h', 'Retirement savings now ($)', 150000),
    R('x', 'Milestone') + R('t', 'Target') + M('d', 'You have'), `function go() { const a = v('a'), x = a < 30 ? 0.5 : a < 35 ? 1 : a < 40 ? 2 : a < 45 ? 3 : a < 50 ? 4 : a < 55 ? 6 : a < 60 ? 7 : a < 67 ? 8 : 10; put('x', x + '× salary'); put('t', $$(x * v('s'))); put('d', x * v('s') ? num(v('h') / (x * v('s')) * 100, 0) + '% of target' : '–'); }`);
  K('raiseinflation', 'Did My Raise Beat Inflation?', 'chart-line', Z.b, '4% raise, 3% inflation: up 1%.', 'Whether a raise actually increased what your pay can buy.',
    '', f('o', 'Old salary ($)', 60000) + f('n', 'New salary ($)', 62400) + f('i', 'Inflation (%)', 3),
    R('r', 'Raise') + R('need', 'Needed to keep up') + M('real', 'Real change'), `function go() { const r = v('o') ? (v('n') / v('o') - 1) * 100 : 0, real = ((1 + r / 100) / (1 + v('i') / 100) - 1) * 100; put('r', num(r) + '%'); put('need', $$(v('o') * (1 + v('i') / 100))); put('real', (real >= 0 ? 'Up ' : 'Down ') + num(Math.abs(real), 2) + '%'); }`);
  K('payoffby', 'Pay Off a Card By…', 'credit-card', Z.r, '$3,000 in 12 months: $284 a month.', 'The monthly payment needed to clear a balance by a chosen time.',
    '', f('b', 'Balance ($)', 3000) + f('r', 'APR (%)', 22) + f('m', 'Months', 12),
    R('i', 'Interest paid') + M('p', 'Pay each month'), `function go() { const r = v('r') / 1200, n = v('m'), p = !n ? 0 : r ? v('b') * r / (1 - Math.pow(1 + r, -n)) : v('b') / n; put('p', $$(p)); put('i', $$(p * n - v('b'))); }`);
  K('exchangefee', 'Exchange Fee Check', 'globe', Z.t, 'That booth charges 7.5% hidden.', 'How much a currency exchange really charges, compared with the market rate.',
    'Look up the market rate first.', f('m', 'Market rate (per $1)', 0.92) + f('g', 'Rate offered (per $1)', 0.85) + f('a', 'Changing ($)', 500) + f('fee', 'Flat fee ($)', 0),
    R('get', 'You get') + R('fair', 'At market rate') + M('c', 'Real cost'), `function go() { const get = Math.max(0, v('a') - v('fee')) * v('g'), fair = v('a') * v('m'), c = fair ? (fair - get) / fair * 100 : 0; put('get', num(get, 2)); put('fair', num(fair, 2)); put('c', num(c, 1) + '% (' + $$(v('m') ? (fair - get) / v('m') : 0) + ')'); }`);
  K('newcarfuel', 'New Car Fuel Savings', 'car', Z.g, '22 to 40 MPG: $900 a year.', 'What a more efficient car saves on fuel.',
    '', f('m', 'Miles a year', 12000) + f('a', 'Current MPG', 22) + f('b', 'New MPG', 40) + f('g', 'Gas price ($/gal)', 3.4),
    R('ga', 'Gallons saved') + M('s', 'Saved a year'), `function go() { const ga = (v('a') ? v('m') / v('a') : 0) - (v('b') ? v('m') / v('b') : 0); put('ga', num(ga, 0)); put('s', $$(ga * v('g'))); }`);
  K('debtorsave', 'Pay Debt or Save?', 'scale', Z.v, 'Debt at 18% beats savings at 4%.', 'Compare paying extra on a debt with putting the money in savings.',
    'Keep a small emergency fund either way.', f('a', 'Extra money ($)', 2000) + f('d', 'Debt interest (%)', 18) + f('s', 'Savings interest (%)', 4),
    R('dd', 'Paying debt saves a year') + R('ss', 'Saving earns a year') + M('w', 'Better move'), `function go() { put('dd', $$(v('a') * v('d') / 100)); put('ss', $$(v('a') * v('s') / 100)); put('w', v('d') > v('s') ? 'Pay the debt' : 'Save it'); }`);
  K('hourlyvssalary', 'Hourly vs Salaried Offer', 'briefcase', Z.i, 'Salary is worth $36.50 an hour.', 'Compare an hourly job with a salaried one, overtime and benefits included.',
    '', f('s', 'Salary ($/yr)', 76000) + f('sh', 'Salaried hours a week', 45) + f('h', 'Hourly rate ($)', 34) + f('hh', 'Hourly hours a week', 40) + f('ot', 'Overtime hours a week', 3, undefined, true),
    R('se', 'Salary per hour worked') + R('hy', 'Hourly job a year') + M('w', 'Pays more'), `function go() { const se = v('sh') ? v('s') / (v('sh') * 52) : 0, hy = (v('h') * v('hh') + v('h') * 1.5 * v('ot')) * 52; put('se', $$(se)); put('hy', $$(hy)); put('w', hy > v('s') ? 'Hourly, by ' + $$(hy - v('s')) : 'Salary, by ' + $$(v('s') - hy)); }`);
  K('shareofincome', 'Share of Income', 'chart-bar', Z.b, 'Rent is 34% of your pay.', 'What share of your income a bill takes, against common guidelines.',
    '', f('b', 'Monthly bill ($)', 1700) + f('i', 'Monthly take-home ($)', 5000) + f('t', 'Type', '30', o([['30', 'Housing (aim ≤ 30%)'], ['15', 'Transport (aim ≤ 15%)'], ['12', 'Food (aim ≤ 12%)'], ['20', 'Debt payments (aim ≤ 20%)']])),
    R('g', 'Guideline') + M('p', 'Share of income'), `function go() { const p = v('i') ? v('b') / v('i') * 100 : 0; put('p', num(p, 0) + '%'); put('g', '≤ ' + $('t').value + '% (' + (p <= +$('t').value ? 'within' : 'over') + ')'); }`);
  K('flipprofit', 'Flip Profit', 'tag', Z.am, 'Bought $40, sold $120: $58 profit.', 'Profit from buying, fixing up and reselling something.',
    '', f('b', 'Bought for ($)', 40) + f('fx', 'Fix-up costs ($)', 10) + f('s', 'Sold for ($)', 120) + f('fee', 'Selling fees (%)', 10) + f('h', 'Hours spent', 3),
    R('ph', 'Per hour') + R('roi', 'Return') + M('p', 'Profit'), `function go() { const cost = v('b') + v('fx'), p = v('s') * (1 - v('fee') / 100) - cost; put('p', $$(p)); put('ph', v('h') ? $$(p / v('h')) : '–'); put('roi', cost ? num(p / cost * 100, 0) + '%' : '–'); }`);
  K('rentalcashflow', 'Rental Cash Flow', 'house', Z.g, '$310 a month after costs.', 'Monthly cash flow from a rental property.',
    'Leave room for vacancy and repairs.', f('r', 'Rent ($/month)', 2000) + f('m', 'Mortgage ($/month)', 1150) + f('t', 'Taxes and insurance ($/month)', 330) + f('h', 'HOA ($/month)', 0) + f('v', 'Vacancy and repairs (%)', 10) + f('pm', 'Management (%)', 0),
    R('ex', 'Costs a month') + R('y', 'A year') + M('c', 'Cash flow a month'), `function go() { const ex = v('m') + v('t') + v('h') + v('r') * (v('v') + v('pm')) / 100, c = v('r') - ex; put('ex', $$(ex)); put('c', $$(c)); put('y', $$(c * 12)); }`);
  K('caprate', 'Cap Rate', 'house', Z.br, '$18,000 net on $300,000: 6%.', 'A rental property’s yearly net income as a share of its price.',
    'Net operating income leaves out the mortgage.', f('r', 'Yearly rent ($)', 24000) + f('e', 'Yearly costs, no mortgage ($)', 6000) + f('p', 'Property price ($)', 300000),
    R('noi', 'Net operating income') + M('c', 'Cap rate'), `function go() { const noi = v('r') - v('e'); put('noi', $$(noi)); put('c', v('p') ? num(noi / v('p') * 100, 2) + '%' : '–'); }`);
  K('homesale', 'Home Sale Proceeds', 'house', Z.am, 'Sell for $450k, walk away with $168k.', 'What you’d keep after selling a home, agent fees and the mortgage.',
    '', f('p', 'Sale price ($)', 450000) + f('m', 'Mortgage left ($)', 250000) + f('a', 'Agent commission (%)', 5) + f('c', 'Other closing costs (%)', 1.5) + f('r', 'Repairs and moving ($)', 5000, undefined, true),
    R('fees', 'Commission and costs') + M('n', 'You keep'), `function go() { const fees = v('p') * (v('a') + v('c')) / 100; put('fees', $$(fees)); put('n', $$(v('p') - fees - v('m') - v('r'))); }`);

  L('choresforpay', 'Chores for Pay', 'list-checks', Z.p, 'Maya earned $12 this week.', 'Extra chores kids can do for money, and what they’ve earned.',
    [['n', 'Chore'], ['w', 'Who'], ['a', 'Pays', 'money']], { right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# chores, $ to pay', open: true }, seed: [{ n: 'Wash the car', w: 'Maya', a: 5 }, { n: 'Weed the garden', w: 'Leo', a: 4 }] });
  L('moneygifts', 'Money Gifts Received', 'gift', Z.y, '$350 from birthday cards.', 'Cash and cheques received as gifts, so you can thank people and plan the money.',
    [['n', 'From'], ['d', 'Date', 'date'], ['a', 'Amount', 'money'], ['w', 'Occasion']], { sort: { k: 'd', desc: true }, right: 'a', toggle: { k: 'thanked', on: 'Thanked', note: 'Thanked' }, total: { k: 'a', label: '# gifts, $' }, seed: [{ n: 'Grandma', d: D(-5), a: 50, w: 'Birthday' }] });
  L('autotransfers', 'Automatic Savings Transfers', 'repeat', Z.g, '$650 a month saves itself.', 'Automatic transfers into savings and investments, and the day they run.',
    [['n', 'To'], ['a', 'Amount', 'money'], ['d', 'Day of month', 'number']], { sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# transfers, $ a month' }, seed: [{ n: 'Emergency fund', a: 200, d: 1 }, { n: 'Roth IRA', a: 450, d: 15 }] });

  G('paystub', 'Reading a Pay Stub', 'file-text', Z.b, 'Gross minus deductions = net.', 'What each line on a US pay stub means.',
    'Check every one in the first month of a new job.', [['Lines', [['Gross pay', 'Before anything comes out'], ['Federal income tax', 'Based on your W-4'], ['Social Security', '6.2%'], ['Medicare', '1.45%'], ['State and local tax', 'Varies'], ['Pre-tax deductions', '401(k), health insurance, HSA'], ['Post-tax deductions', 'Roth 401(k), some insurance'], ['Net pay', 'What reaches your bank'], ['YTD', 'Year-to-date totals']]]]);
  G('advisorqs', 'Questions for a Financial Advisor', 'message-circle', Z.i, 'Are you a fiduciary?', 'Questions to ask before hiring a financial advisor.',
    'You’re interviewing them.', [['Ask', [['Are you a fiduciary?', 'Legally bound to act in your interest'], ['How are you paid?', 'Fee-only avoids commissions'], ['What do you charge?', 'Percent of assets, hourly or flat'], ['What are your credentials?', 'CFP, CFA'], ['Who are your typical clients?', 'People like you?'], ['How often will we talk?', ''], ['What happens to my money if you leave?', ''], ['Where are my assets held?', 'A separate custodian']]]]);
  G('collegeoptions', 'College Savings Options', 'graduation-cap', Z.i, '529: tax-free for education.', 'Ways to save for a child’s education in the US.',
    'Start small and early.', [['Options', [['529 plan', 'Tax-free growth for education; state tax breaks in many states'], ['Coverdell ESA', 'Small yearly limit, more investment choice'], ['Roth IRA', 'Contributions can come out for school'], ['Custodial account (UTMA)', 'Child owns it at 18 or 21'], ['Savings bonds', 'Tax-free for education in some cases']]]]);
  G('socialsecurity', 'Social Security Basics', 'sun', Z.o, 'Waiting to 70 means bigger cheques.', 'How US Social Security retirement benefits work.',
    'Check your estimate at ssa.gov.', [['Basics', [['Earning credits', '40 credits, about 10 years of work'], ['Benefit', 'Based on your 35 highest-earning years'], ['Earliest', 'Age 62, reduced for life'], ['Full retirement age', '67 if born 1960 or later'], ['Waiting to 70', 'About 8% more per year after full age'], ['Spouses', 'Can claim up to half of a spouse’s benefit']]]]);
  G('medicare', 'Medicare Basics', 'heart-pulse', Z.t, 'Sign up around 65.', 'The parts of US Medicare and when to enrol.',
    'Enrol in the 7 months around your 65th birthday to avoid penalties.', [['Parts', [['Part A', 'Hospital; usually free'], ['Part B', 'Doctors and outpatient; monthly premium'], ['Part C', 'Medicare Advantage, private plans'], ['Part D', 'Prescription drugs'], ['Medigap', 'Helps pay what A and B don’t']]]]);
  G('healthinsterms', 'Health Insurance Terms', 'heart-pulse', Z.r, 'Deductible: what you pay before cover starts.', 'Health insurance words in plain English.',
    'Compare total yearly cost, not just the premium.', [['Terms', [['Premium', 'What you pay each month for the plan'], ['Deductible', 'What you pay before the plan pays'], ['Copay', 'Flat fee for a visit'], ['Coinsurance', 'Your share after the deductible, e.g. 20%'], ['Out-of-pocket max', 'Most you’ll pay in a year'], ['In-network', 'Doctors with a deal with your plan'], ['HMO', 'Need referrals, stay in network'], ['PPO', 'More choice, higher cost'], ['HDHP', 'High deductible, can pair with an HSA']]]]);
  G('estateterms', 'Estate Planning Terms', 'file-text', Z.k, 'Power of attorney: someone acts for you.', 'The basic documents of an estate plan, explained.',
    'Talk to a lawyer for your situation.', [['Documents', [['Will', 'Who gets what, guardians for kids'], ['Living trust', 'Avoids probate, private'], ['Power of attorney', 'Someone handles money if you can’t'], ['Healthcare proxy', 'Someone makes medical decisions'], ['Living will', 'Your wishes for end-of-life care'], ['Beneficiary forms', 'Override the will for accounts and insurance']]]]);
  G('carinsurance', 'Car Insurance Coverage', 'car', Z.b, 'Liability is the legal minimum.', 'The parts of a car insurance policy and what each covers.',
    'Check your state minimums.', [['Coverage', [['Liability', 'Damage and injuries you cause to others'], ['Collision', 'Your car in a crash'], ['Comprehensive', 'Theft, weather, animals'], ['Uninsured motorist', 'If the other driver has no insurance'], ['Medical payments / PIP', 'Your medical bills'], ['Rental reimbursement', 'Rental while yours is fixed'], ['Roadside assistance', 'Tows, jump starts']]],
      ['Save', [['Higher deductible', 'Lower premium'], ['Bundle', 'With home or renters'], ['Old car', 'Maybe drop collision']]]]);

  P('giftsunder25', 'Gift Ideas Under $25', 'gift', Z.p, 'A nice candle and matches.', 'Thoughtful gifts that don’t cost much.',
    'Small but thoughtful.', 'Pick a gift', ['A nice candle', 'Fancy hot sauce set', 'A good paperback', 'Cosy socks', 'Plant in a pretty pot', 'Local coffee beans', 'Photo printed and framed', 'Puzzle', 'Baking mix and a whisk', 'Card game'], 'Add an idea');

  return list;
}
