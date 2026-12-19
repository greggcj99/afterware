// Shelf, part twenty-four: money (lists, logs and guides).
import { records, checklist, ref } from './engines.js';
import { D, shelfOf } from './kit.js';

export function shelf24(doc) {
  const { list, A } = shelfOf(doc);
  const costs = (key, title, icon, color, blurb, about, tags, seed, what = 'Item') =>
    A(key, 'money', title, icon, color, blurb, about, tags,
      records({ key, title, fields: [['n', what], ['a', 'Cost', 'money'], ['note', 'Notes']], right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# items, $ in all' }, empty: 'Add a cost.', seed }));

  A('cashback', 'money', 'Cashback Earned', 'coins', '#3f7d3a', '$214 back this year.',
    'Cashback and rewards you’ve earned from cards and apps, with the year’s total.',
    'cashback earned rewards credit card points rebate total year',
    records({ key: 'cashback', title: 'Cashback Earned', fields: [['n', 'From'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# rewards, $ in all' }, empty: 'Add a reward.',
      seed: [{ n: 'Credit card', d: D(-5), a: 38.2 }, { n: 'Rebate app', d: D(-30), a: 12.5 }] }));

  A('pricewatch', 'money', 'Price Watch', 'tag', '#d93f4c', 'Buy the vacuum under $250.',
    'Things you want, the price now and the price you’d pay. Buy when it drops.',
    'price watch target price drop sale wait buy alert deal',
    records({ key: 'pricewatch', title: 'Price Watch', fields: [['n', 'Item'], ['p', 'Price now', 'money'], ['t', 'Buy at', 'money']], right: 't', toggle: { k: 'got', on: 'Bought', note: 'Bought' }, count: '# items watched', empty: 'Add an item.',
      seed: [{ n: 'Cordless vacuum', p: 299, t: 250 }, { n: 'Running shoes', p: 140, t: 100 }] }));

  A('autopay', 'money', 'Autopay List', 'repeat', '#2f6fe4', '9 bills pay themselves.',
    'Every bill set to autopay, the day it comes out and which account pays it.',
    'autopay automatic payments bills list account day debit',
    records({ key: 'autopay', title: 'Autopay List', fields: [['n', 'Bill'], ['d', 'Day of month', 'number'], ['a', 'Amount', 'money'], ['w', 'From account']], sort: { k: 'd' }, right: 'a', total: { k: 'a', label: '# autopays, $ a month' }, empty: 'Add an autopay.',
      seed: [{ n: 'Mortgage', d: 1, a: 1850, w: 'Checking' }, { n: 'Phone', d: 12, a: 85, w: 'Credit card' }, { n: 'Internet', d: 20, a: 70, w: 'Credit card' }] }));

  A('coupleexpenses', 'money', 'Shared Expenses', 'users', '#c2417a', 'Alex paid $412, Sam $380.',
    'Shared costs between two people, grouped by who paid, so you can even up.',
    'shared expenses couple roommates who paid even up split',
    records({ key: 'coupleexpenses', title: 'Shared Expenses', sub: 'Grouped by who paid.', fields: [['n', 'What'], ['w', 'Who paid'], ['a', 'Amount', 'money']], group: 'w', right: 'a', total: { k: 'a', label: '# costs, $ in all' }, empty: 'Add a cost.',
      seed: [{ n: 'Groceries', w: 'Alex', a: 142 }, { n: 'Electric bill', w: 'Sam', a: 96 }, { n: 'Dinner out', w: 'Alex', a: 70 }] }));

  A('garagesalepricing', 'money', 'Yard Sale Pricing', 'tag', '#ca8a04', 'Books $1, kids’ clothes 50¢.',
    'What things usually sell for at a yard sale, so pricing goes fast.',
    'yard sale garage sale pricing guide what to charge prices',
    ref({ title: 'Yard Sale Pricing', sub: 'About 10–30% of the new price.', note: 'Price to sell. Half price after noon.', sections: [
      ['Typical prices', [['Hardcover books', '$1–2'], ['Paperbacks', '50¢'], ['Kids’ clothes', '50¢–$2'], ['Adult clothes', '$2–5'], ['Toys', '$1–5'], ['Small appliances', '$5–15'], ['Furniture', '$15–75'], ['DVDs and games', '$1–3']]]] }));

  A('coinjar', 'money', 'Coin Jar', 'coins', '#b45309', '$63.40 in the jar.',
    'Log what goes into the coin jar or change jar, and the total when you cash it in.',
    'coin jar change jar savings loose change total piggy bank',
    records({ key: 'coinjar', title: 'Coin Jar', fields: [['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '$ in the jar' }, empty: 'Add some change.',
      seed: [{ d: D(-2), a: 3.4 }, { d: D(-14), a: 20 }, { d: D(-40), a: 40 }] }));

  A('willchecklist', 'money', 'Will and Estate', 'file-text', '#23201b', 'Will done, guardian named.',
    'The papers every adult should have in order: a will, guardians, power of attorney, beneficiaries.',
    'will estate planning checklist guardian power of attorney beneficiaries documents',
    checklist({ key: 'willchecklist', title: 'Will and Estate', sub: 'A lawyer can help with each.', sections: [
      ['Papers', ['Will', 'Guardian for children named', 'Financial power of attorney', 'Healthcare proxy', 'Living will']],
      ['Accounts', ['Beneficiaries on retirement accounts', 'Beneficiaries on life insurance', 'Payable-on-death on bank accounts']],
      ['Tell someone', ['Where the papers are', 'Who the executor is', 'Password manager emergency access']]] }));

  A('beneficiaries', 'money', 'Beneficiaries', 'users', '#6550e8', 'Updated after the baby.',
    'Who is named as beneficiary on each account and policy, and when you last checked.',
    'beneficiaries accounts life insurance retirement who named check update',
    records({ key: 'beneficiaries', title: 'Beneficiaries', fields: [['n', 'Account or policy'], ['w', 'Beneficiary'], ['d', 'Last checked', 'date']], count: '# accounts', empty: 'Add an account.',
      seed: [{ n: '401(k)', w: 'Spouse', d: D(-200) }, { n: 'Life insurance', w: 'Spouse, then kids', d: D(-200) }] }));

  A('creditfreeze', 'money', 'Credit Freeze', 'lock', '#0e7490', 'All three bureaus frozen.',
    'Freeze your credit at all three US bureaus so nobody can open accounts in your name. It’s free.',
    'credit freeze equifax experian transunion identity theft protection free',
    checklist({ key: 'creditfreeze', title: 'Credit Freeze', sub: 'Free. Unfreeze when you apply for credit.', sections: [
      ['Freeze at', ['Equifax', 'Experian', 'TransUnion']],
      ['Also', ['Save the PINs or logins somewhere safe', 'Freeze your kids’ credit too', 'Free credit reports: annualcreditreport.com']]] }));

  A('idtheft', 'money', 'Identity Theft Steps', 'lock', '#d93f4c', 'Report it at IdentityTheft.gov.',
    'What to do if someone steals your identity or card details.',
    'identity theft what to do steps stolen card fraud report ftc',
    ref({ title: 'Identity Theft Steps', sub: 'Act fast.', sections: [
      ['Right away', [['Call the bank or card', 'Freeze or cancel the card'], ['Change passwords', 'Email first, then banks'], ['Freeze credit', 'At all three bureaus']]],
      ['Report', [['US', 'IdentityTheft.gov (FTC)'], ['Police', 'If a report is needed'], ['Keep notes', 'Who you spoke to, when']]]] }));

  A('scams', 'money', 'Scam Warning Signs', 'bell', '#ea7a24', 'Gift cards? It’s a scam.',
    'The signs of common scams, so you can spot them and warn family.',
    'scam warning signs fraud phishing gift cards phone scams elderly protect',
    ref({ title: 'Scam Warning Signs', sub: 'When in doubt, hang up and call back.', sections: [
      ['Red flags', [['Pay with gift cards', 'Always a scam'], ['Act now or else', 'Pressure is a trick'], ['Keep it secret', 'Real companies don’t ask that'], ['Wire money or crypto', 'Hard to get back'], ['Too good to be true', 'Prizes you didn’t enter']]],
      ['Common ones', [['Fake bank call', 'Your bank won’t ask for your PIN'], ['Grandchild in trouble', 'Call them directly'], ['Package delivery text', 'Don’t tap the link'], ['Tech support pop-up', 'Close the browser']]]] }));

  A('moneylessons', 'money', 'Money Lessons by Age', 'graduation-cap', '#3f7d3a', 'Age 6: save for a toy.',
    'Money ideas to teach children at each age.',
    'money lessons kids age teach children financial literacy allowance saving',
    ref({ title: 'Money Lessons by Age', sub: 'One idea at a time.', sections: [
      ['Ages 3–5', [['Coins', 'Name them and count them'], ['Waiting', 'You may have to wait for things']]],
      ['Ages 6–10', [['Save for something', 'A toy they choose'], ['Compare prices', 'At the store'], ['Spend, save, give', 'Three jars']]],
      ['Ages 11–14', [['Budget', 'For a trip or event'], ['Bank account', 'Open one together'], ['Ads', 'What they want you to do']]],
      ['Ages 15–18', [['Paycheck', 'Taxes and take-home'], ['Credit', 'How interest works'], ['Investing', 'Starting early grows more']]]] }));

  A('rentalincome', 'money', 'Rental Income', 'house', '#0f8a7e', '$1,450 in, $320 out.',
    'Rent received and costs for a rental property or room, for the year and for taxes.',
    'rental income property landlord rent received expenses log tax',
    records({ key: 'rentalincome', title: 'Rental Income', sub: 'Costs as negative amounts.', fields: [['n', 'What'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# entries, $ net' }, empty: 'Add rent or a cost.',
      seed: [{ n: 'Rent', d: D(-3), a: 1450 }, { n: 'Plumber', d: D(-12), a: -320 }, { n: 'Rent', d: D(-33), a: 1450 }] }));

  A('saleshopping', 'money', 'Sale Shopping List', 'shopping-bag', '#d93f4c', 'TV at $399, Saturday only.',
    'Your list for big sale days: what, where and the sale price, with a running total.',
    'sale shopping list black friday deals price store total budget',
    records({ key: 'saleshopping', title: 'Sale Shopping List', fields: [['n', 'Item'], ['w', 'Store'], ['p', 'Sale price', 'money']], right: 'p', toggle: { k: 'got', on: 'Got it', note: 'Got it' }, total: { k: 'p', label: '# items, $ in all' }, empty: 'Add a deal.',
      seed: [{ n: '55 in TV', w: 'Best Buy', p: 399 }, { n: 'Air fryer', w: 'Target', p: 59 }] }));

  costs('schoolbudget', 'Back-to-School Budget', 'graduation-cap', '#4338ca', '$286 so far for two kids.',
    'What back-to-school costs: clothes, shoes, supplies and fees, with a total.',
    'back to school budget costs clothes shoes supplies fees total kids',
    [{ n: 'Shoes', a: 70, note: 'Both kids' }, { n: 'Supplies', a: 56, note: '' }, { n: 'Backpacks', a: 60, note: '' }, { n: 'Clothes', a: 100, note: '' }]);

  costs('partybudget', 'Party Budget', 'party-popper', '#c2417a', '$240 for the birthday party.',
    'Costs for a party: food, cake, decorations and favours, with a total.',
    'party budget costs birthday food cake decorations favours total',
    [{ n: 'Pizza', a: 80, note: '6 large' }, { n: 'Cake', a: 45, note: '' }, { n: 'Decorations', a: 30, note: '' }, { n: 'Party bags', a: 40, note: '12 kids' }]);

  costs('movingcosts', 'Moving Costs', 'package', '#7c5a3a', '$2,300 to move.',
    'Every cost of a move: truck, movers, boxes, deposits and cleaning.',
    'moving costs budget truck movers boxes deposit cleaning total',
    [{ n: 'Movers', a: 1400, note: '3 hours' }, { n: 'Boxes and tape', a: 120, note: '' }, { n: 'Cleaning', a: 250, note: '' }, { n: 'New deposit', a: 1650, note: '' }]);

  costs('petcosts', 'Pet Costs', 'paw-print', '#ea7a24', '$1,340 on the dog this year.',
    'What your pet costs: food, vet, grooming, boarding and toys.',
    'pet costs dog cat expenses vet food grooming boarding total',
    [{ n: 'Food', a: 55, note: 'Monthly bag' }, { n: 'Vet checkup', a: 180, note: '' }, { n: 'Grooming', a: 70, note: '' }]);

  costs('babycosts', 'Baby Costs', 'baby', '#c2417a', '$900 on gear so far.',
    'Costs of a new baby: gear, nursery, diapers and childcare.',
    'baby costs budget gear nursery diapers childcare expenses newborn',
    [{ n: 'Car seat', a: 220, note: '' }, { n: 'Crib', a: 300, note: '' }, { n: 'Stroller', a: 280, note: '' }, { n: 'Diapers (month)', a: 80, note: '' }]);

  A('contractorquotes', 'money', 'Contractor Quotes', 'hammer', '#b45309', 'Three quotes for the roof.',
    'Quotes from contractors for a job, side by side, with notes on each.',
    'contractor quotes compare estimates roofer plumber job bids home repair',
    records({ key: 'contractorquotes', title: 'Contractor Quotes', fields: [['n', 'Company'], ['j', 'Job'], ['a', 'Quote', 'money'], ['note', 'Notes']], group: 'j', sort: { k: 'a' }, right: 'a', count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Top Roofing', j: 'Roof', a: 11800, note: '20-yr warranty' }, { n: 'ABC Roofers', j: 'Roof', a: 10400, note: 'Can start May' }, { n: 'Joe’s', j: 'Roof', a: 13200, note: '' }] }));

  A('insurancequotes', 'money', 'Insurance Quotes', 'umbrella', '#0e7490', 'Save $310 switching car insurance.',
    'Insurance quotes to compare at renewal: company, yearly price and deductible.',
    'insurance quotes compare car home renters premium deductible renewal',
    records({ key: 'insurancequotes', title: 'Insurance Quotes', fields: [['n', 'Company'], ['t', 'Type, e.g. Car'], ['a', 'Per year', 'money'], ['dd', 'Deductible', 'money']], group: 't', sort: { k: 'a' }, right: 'a', count: '# quotes', empty: 'Add a quote.',
      seed: [{ n: 'Current insurer', t: 'Car', a: 1620, dd: 500 }, { n: 'Quote A', t: 'Car', a: 1310, dd: 500 }] }));

  A('tuition', 'money', 'Tuition Payments', 'graduation-cap', '#6550e8', 'Spring term due Jan 15.',
    'School, college or activity tuition payments, due dates and what’s paid.',
    'tuition payments due school college fees term semester paid',
    records({ key: 'tuition', title: 'Tuition Payments', fields: [['n', 'What'], ['d', 'Due', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'paid', on: 'Paid', note: 'Paid' }, total: { k: 'a', label: '# payments, $ still to pay', open: 1 }, empty: 'Add a payment.',
      seed: [{ n: 'Spring term', d: D(27), a: 4800 }, { n: 'Dance classes', d: D(12), a: 240 }] }));

  A('studentloans', 'money', 'Student Loans', 'graduation-cap', '#d93f4c', '$28,400 across 4 loans.',
    'Each student loan with its balance, rate and servicer, and the total you owe.',
    'student loans balance interest rate servicer total owed list',
    records({ key: 'studentloans', title: 'Student Loans', fields: [['n', 'Loan'], ['r', 'Rate', 'number', '%'], ['s', 'Servicer'], ['b', 'Balance', 'money']], sort: { k: 'r', desc: true }, right: 'b', total: { k: 'b', label: '# loans, $ owed' }, empty: 'Add a loan.',
      seed: [{ n: 'Grad loan', r: 6.8, s: 'Servicer A', b: 12400 }, { n: 'Sub loan 2', r: 4.5, s: 'Servicer A', b: 9000 }, { n: 'Sub loan 1', r: 3.7, s: 'Servicer A', b: 7000 }] }));

  A('mycards', 'money', 'My Credit Cards', 'credit-card', '#4338ca', '3 cards, due on the 5th, 12th, 22nd.',
    'Your credit cards: due day, limit and rate. No card numbers.',
    'credit cards list due date limit apr rate my cards',
    records({ key: 'mycards', title: 'My Credit Cards', sub: 'Never store card numbers here.', fields: [['n', 'Card'], ['d', 'Due day', 'number'], ['r', 'APR', 'number', '%'], ['l', 'Limit', 'money']], sort: { k: 'd' }, right: 'l', count: '# cards', empty: 'Add a card.',
      seed: [{ n: 'Cashback card', d: 5, r: 24.9, l: 8000 }, { n: 'Travel card', d: 12, r: 22.4, l: 12000 }] }));

  A('payin4', 'money', 'Pay-Later Plans', 'calendar', '#ea7a24', '2 payments left on the couch.',
    'Buy-now-pay-later plans: what’s left to pay and when, so none sneak up on you.',
    'buy now pay later pay in 4 klarna afterpay installments due',
    records({ key: 'payin4', title: 'Pay-Later Plans', fields: [['n', 'What'], ['d', 'Next payment', 'date'], ['a', 'Payment', 'money'], ['l', 'Payments left', 'number', ' left']], sort: { k: 'd' }, dueIn: 'd', right: 'a', toggle: { k: 'done', on: 'Paid off', note: 'Paid off' }, count: '# plans', empty: 'Add a plan.',
      seed: [{ n: 'Couch', d: D(6), a: 112.5, l: 2 }, { n: 'Headphones', d: D(13), a: 37.5, l: 3 }] }));

  A('retireages', 'money', 'Retirement Ages', 'calendar-check', '#0f8a7e', 'Medicare at 65.',
    'The key ages for US retirement accounts and benefits.',
    'retirement ages 59 1/2 62 65 67 medicare social security rmd 73 penalty',
    ref({ title: 'Retirement Ages', sub: 'US rules, which can change.', note: 'Check current rules with SSA.gov and Medicare.gov.', sections: [
      ['Ages', [['50', 'Catch-up contributions allowed'], ['59½', 'Retirement account withdrawals without penalty'], ['62', 'Earliest Social Security, reduced'], ['65', 'Medicare'], ['67', 'Full Social Security (born 1960 or later)'], ['70', 'Social Security stops growing'], ['73', 'Required minimum distributions start']]]] }));

  A('yearendmoney', 'money', 'Year-End Money', 'calendar', '#3f7d3a', 'Use the FSA before Dec 31.',
    'Money jobs to do before the year ends.',
    'year end money checklist december fsa retirement contributions taxes donations',
    checklist({ key: 'yearendmoney', title: 'Year-End Money', sub: 'Before December 31.', sections: [
      ['Use it or lose it', ['Spend FSA money', 'Use insurance deductible if met', 'Use vacation days']],
      ['Taxes', ['Max retirement contributions', 'Charitable donations and receipts', 'Gather tax documents in January']],
      ['Plan', ['Review subscriptions', 'Set next year’s budget', 'Check credit reports']]] }));

  A('openenrollment', 'money', 'Open Enrollment', 'heart-pulse', '#c2417a', 'Compare plans before Nov 15.',
    'What to check when choosing work benefits at open enrollment.',
    'open enrollment benefits health insurance plan choose fsa hsa checklist',
    checklist({ key: 'openenrollment', title: 'Open Enrollment', sub: 'Once a year.', sections: [
      ['Health', ['Your doctors in network?', 'Compare deductibles and premiums', 'Prescription costs', 'HSA or FSA amount']],
      ['Other', ['Dental and vision', 'Life and disability cover', 'Retirement contribution %', 'Update dependents']]] }));

  A('cashtips', 'money', 'Tips Log', 'coins', '#ca8a04', '$184 in tips this week.',
    'Log tips from each shift, so you know your real hourly pay and have a record for taxes.',
    'tips log server bartender shifts cash tips income record tax',
    records({ key: 'cashtips', title: 'Tips Log', fields: [['d', 'Shift date', 'date'], ['h', 'Hours', 'number', ' h'], ['a', 'Tips', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# shifts, $ in tips' }, empty: 'Log a shift.',
      seed: [{ d: D(-1), h: 6, a: 96 }, { d: D(-2), h: 5, a: 88 }] }));

  A('rentpayments', 'money', 'Rent Payments', 'key', '#2f6fe4', 'Paid on time 11 months running.',
    'A record of each rent payment, in case you ever need proof.',
    'rent payments log record proof paid landlord monthly',
    records({ key: 'rentpayments', title: 'Rent Payments', fields: [['d', 'Paid on', 'date'], ['a', 'Amount', 'money'], ['m', 'How, e.g. Check 1042']], sort: { k: 'd', desc: true }, right: 'a', count: '# payments', empty: 'Log a payment.',
      seed: [{ d: D(-18), a: 1650, m: 'Bank transfer' }, { d: D(-49), a: 1650, m: 'Bank transfer' }] }));

  A('loanpayments', 'money', 'Loan Payments', 'receipt', '#7c5a3a', '$4,800 paid on the car.',
    'A log of payments on any loan, with the total paid so far.',
    'loan payments log car loan personal loan paid total record',
    records({ key: 'loanpayments', title: 'Loan Payments', fields: [['n', 'Loan'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', total: { k: 'a', label: '# payments, $ paid' }, empty: 'Log a payment.',
      seed: [{ n: 'Car loan', d: D(-10), a: 400 }, { n: 'Car loan', d: D(-40), a: 400 }] }));

  A('paydeductions', 'money', 'Paycheck Deductions', 'file-text', '#23201b', 'Where $640 of each check goes.',
    'What comes out of each paycheck: taxes, insurance, retirement. Copy them from a pay stub.',
    'paycheck deductions pay stub taxes insurance 401k withheld',
    records({ key: 'paydeductions', title: 'Paycheck Deductions', fields: [['n', 'Deduction'], ['a', 'Per check', 'money']], sort: { k: 'a', desc: true }, right: 'a', total: { k: 'a', label: '# deductions, $ a check' }, empty: 'Add a deduction.',
      seed: [{ n: 'Federal tax', a: 240 }, { n: 'Social Security and Medicare', a: 153 }, { n: '401(k)', a: 120 }, { n: 'Health insurance', a: 95 }, { n: 'State tax', a: 32 }] }));

  A('budgetguide', 'money', 'Budget Guide', 'chart-bar', '#0e7490', 'Housing: about 30%.',
    'Rough shares of take-home pay for each part of a budget, as a starting point.',
    'budget guide percentages housing food transport savings categories how much',
    ref({ title: 'Budget Guide', sub: 'Share of take-home pay. Adjust to your life.', sections: [
      ['Needs', [['Housing', '25–35%'], ['Transport', '10–15%'], ['Food', '10–15%'], ['Utilities and phone', '5–10%'], ['Insurance and health', '5–10%']]],
      ['Goals and wants', [['Savings', '10–20%'], ['Debt payments', 'Up to 10%'], ['Fun and personal', '5–10%'], ['Giving', 'Your choice']]]] }));

  A('confirmations', 'money', 'Payment Confirmations', 'hash', '#4338ca', 'Water bill: #88213.',
    'Confirmation numbers for bills and payments, in case a payment goes missing.',
    'payment confirmation numbers bills record proof reference',
    records({ key: 'confirmations', title: 'Payment Confirmations', fields: [['n', 'Paid'], ['c', 'Confirmation #'], ['d', 'Date', 'date'], ['a', 'Amount', 'money']], sort: { k: 'd', desc: true }, right: 'a', count: '# payments', empty: 'Add a payment.',
      seed: [{ n: 'Water bill', c: '88213', d: D(-4), a: 62.1 }, { n: 'Property tax', c: 'PT-5512', d: D(-60), a: 2800 }] }));

  return list;
}
