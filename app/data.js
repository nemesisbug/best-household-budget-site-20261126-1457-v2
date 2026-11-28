// HomeLedger seed data — the Rivera household, November 2026.
// Every figure on the site is computed from these rows: category totals,
// budget progress, bills and goals all read from this one file.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  members: ['Marina', 'Daniel', 'Sofia (9)', 'Leo (6)'],
  month: 'November 2026',
  monthShort: 'Nov 2026',
  currency: 'USD',
};

export const CATEGORIES = {
  Housing: { color: '#1e5b3c', blurb: 'Rent, insurance & home' },
  Groceries: { color: '#5f8f6a', blurb: 'Food & household shopping' },
  Transport: { color: '#4a6b8a', blurb: 'Fuel, transit & car' },
  Utilities: { color: '#c99a2e', blurb: 'Power, water, net & phone' },
  Dining: { color: '#c96f3b', blurb: 'Eating out & takeaway' },
  Entertainment: { color: '#7b4b6e', blurb: 'Fun, films & streaming' },
  Health: { color: '#3e7c6b', blurb: 'Pharmacy & care' },
  'Kids & Education': { color: '#a87c1f', blurb: 'School, lessons & clothes' },
  Clothing: { color: '#6b7fa8', blurb: 'Clothes & shoes' },
  Misc: { color: '#9a8b7a', blurb: 'Gifts & one-offs' },
  Savings: { color: '#2e7d5b', blurb: 'Moved to goals' },
};

// Monthly budget per spending category (Savings is a transfer, not a budget).
export const BUDGETS = {
  Housing: 1650,
  Groceries: 800,
  Transport: 360,
  Utilities: 285,
  Dining: 260,
  Entertainment: 180,
  Health: 240,
  'Kids & Education': 320,
  Clothing: 140,
  Misc: 150,
};

// Income rows for November 2026.
export const INCOME = [
  { id: 'i01', date: '2026-11-01', desc: 'Salary — Marina Rivera, teacher', amount: 2600 },
  { id: 'i02', date: '2026-11-01', desc: 'Salary — Daniel Rivera, mechanic', amount: 2400 },
  { id: 'i03', date: '2026-11-15', desc: 'Weekend repair jobs — Daniel', amount: 450 },
  { id: 'i04', date: '2026-11-15', desc: 'Bank interest & refund', amount: 120 },
];

// Every November expense, oldest first. Totals are summed from here.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Rent — Maple Street apartment', category: 'Housing', amount: 1450.0 },
  { id: 't02', date: '2026-11-01', desc: 'Emergency fund transfer', category: 'Savings', amount: 400.0 },
  { id: 't03', date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 186.4 },
  { id: 't04', date: '2026-11-02', desc: 'Pharmacy — cold medicine', category: 'Health', amount: 34.8 },
  { id: 't05', date: '2026-11-03', desc: 'Home insurance, monthly', category: 'Housing', amount: 200.0 },
  { id: 't06', date: '2026-11-03', desc: 'Pizza night — family', category: 'Dining', amount: 38.5 },
  { id: 't07', date: '2026-11-04', desc: 'Fuel — Shell', category: 'Transport', amount: 48.2 },
  { id: 't08', date: '2026-11-04', desc: 'School supplies — Sofia & Leo', category: 'Kids & Education', amount: 64.2 },
  { id: 't09', date: '2026-11-05', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 142.75 },
  { id: 't10', date: '2026-11-05', desc: 'Electric bill — City Power', category: 'Utilities', amount: 96.4 },
  { id: 't11', date: '2026-11-06', desc: 'Streaming — movies & music', category: 'Entertainment', amount: 15.99 },
  { id: 't12', date: '2026-11-07', desc: 'Café — Saturday breakfast', category: 'Dining', amount: 24.6 },
  { id: 't13', date: '2026-11-07', desc: 'Internet — Fiber 200', category: 'Utilities', amount: 65.0 },
  { id: 't14', date: '2026-11-08', desc: 'Bus passes — monthly', category: 'Transport', amount: 96.0 },
  { id: 't15', date: '2026-11-08', desc: 'Winter jackets — kids', category: 'Clothing', amount: 118.0 },
  { id: 't16', date: '2026-11-09', desc: 'Farmers market', category: 'Groceries', amount: 58.2 },
  { id: 't17', date: '2026-11-09', desc: 'Movie night — cinema', category: 'Entertainment', amount: 42.0 },
  { id: 't18', date: '2026-11-10', desc: 'Water bill', category: 'Utilities', amount: 42.3 },
  { id: 't19', date: '2026-11-10', desc: 'Dentist — Leo check-up', category: 'Health', amount: 120.0 },
  { id: 't20', date: '2026-11-11', desc: 'Fuel — Shell', category: 'Transport', amount: 52.75 },
  { id: 't21', date: '2026-11-11', desc: 'Gift — Grandma birthday', category: 'Misc', amount: 45.0 },
  { id: 't22', date: '2026-11-12', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 164.9 },
  { id: 't23', date: '2026-11-12', desc: 'Piano lessons — Sofia', category: 'Kids & Education', amount: 110.0 },
  { id: 't24', date: '2026-11-13', desc: 'Restaurant — anniversary dinner', category: 'Dining', amount: 68.0 },
  { id: 't25', date: '2026-11-14', desc: 'Phone — family plan', category: 'Utilities', amount: 55.0 },
  { id: 't26', date: '2026-11-15', desc: 'Car wash & vacuum', category: 'Transport', amount: 18.0 },
  { id: 't27', date: '2026-11-15', desc: 'Vacation fund transfer', category: 'Savings', amount: 200.0 },
  { id: 't28', date: '2026-11-16', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 98.45 },
  { id: 't29', date: '2026-11-16', desc: 'Board game — family night', category: 'Entertainment', amount: 28.5 },
  { id: 't30', date: '2026-11-17', desc: 'Takeaway — Thai', category: 'Dining', amount: 32.4 },
  { id: 't31', date: '2026-11-18', desc: 'Fuel — Shell', category: 'Transport', amount: 45.6 },
  { id: 't32', date: '2026-11-18', desc: 'Kids clothes — winter set', category: 'Kids & Education', amount: 78.9 },
  { id: 't33', date: '2026-11-19', desc: 'Vitamins & first aid', category: 'Health', amount: 28.4 },
  { id: 't34', date: '2026-11-20', desc: 'Bulk store — pantry stock-up', category: 'Groceries', amount: 132.6 },
  { id: 't35', date: '2026-11-20', desc: 'Home repair — leaky tap', category: 'Misc', amount: 62.3 },
  { id: 't36', date: '2026-11-21', desc: 'Restaurant — friends visiting', category: 'Dining', amount: 74.8 },
  { id: 't37', date: '2026-11-22', desc: 'Parking — city centre', category: 'Transport', amount: 22.0 },
  { id: 't38', date: '2026-11-23', desc: 'Concert tickets — local band', category: 'Entertainment', amount: 86.0 },
  { id: 't39', date: '2026-11-24', desc: 'School field trip — Leo', category: 'Kids & Education', amount: 35.0 },
  { id: 't40', date: '2026-11-25', desc: 'Fuel — Shell', category: 'Transport', amount: 51.4 },
  { id: 't41', date: '2026-11-26', desc: 'Café — morning coffee', category: 'Dining', amount: 19.9 },
];

// Savings goals.
export const GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Six months of rent, ready for anything', saved: 4350, target: 6000, color: '#1e5b3c' },
  { id: 'g2', name: 'Family vacation — Bali', note: 'Flights and a week by the sea, July 2027', saved: 1120, target: 1800, color: '#c96f3b' },
  { id: 'g3', name: 'New car down payment', note: 'Trading the old hatchback next spring', saved: 1650, target: 4000, color: '#4a6b8a' },
];

// Regular bills with due day and status for November.
export const BILLS = [
  { id: 'b1', name: 'Rent', amount: 1450, due: 'Nov 1', paid: true },
  { id: 'b2', name: 'Electric — City Power', amount: 96.4, due: 'Nov 12', paid: true },
  { id: 'b3', name: 'Internet — Fiber 200', amount: 65, due: 'Nov 15', paid: true },
  { id: 'b4', name: 'Phone — family plan', amount: 55, due: 'Nov 18', paid: true },
  { id: 'b5', name: 'Car insurance', amount: 120, due: 'Nov 22', paid: false },
  { id: 'b6', name: 'Water', amount: 42.3, due: 'Nov 25', paid: false },
  { id: 'b7', name: 'Credit card', amount: 310, due: 'Nov 28', paid: false },
];

// Six-month history for the reports chart.
export const MONTHS = [
  { month: 'Jun', income: 5420, spent: 4380 },
  { month: 'Jul', income: 5570, spent: 4610 },
  { month: 'Aug', income: 5480, spent: 4290 },
  { month: 'Sep', income: 5620, spent: 4520 },
  { month: 'Oct', income: 5570, spent: 4310 },
  { month: 'Nov', income: 5570, spent: 4153.24 },
];

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

// Sums computed from the rows passed in (seed data by default), so the
// site can never disagree with itself — and so a transaction added in the
// browser updates every total, not just the table.
export function totalIncome(income = INCOME) {
  return income.reduce((s, r) => s + r.amount, 0);
}

export function totalSpent(transactions = TRANSACTIONS) {
  return transactions.filter((t) => t.category !== 'Savings')
    .reduce((s, t) => s + t.amount, 0);
}

export function totalSaved(transactions = TRANSACTIONS) {
  return transactions.filter((t) => t.category === 'Savings')
    .reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(transactions = TRANSACTIONS) {
  const out = {};
  for (const t of transactions) {
    if (t.category === 'Savings') continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function totalBudget(budgets = BUDGETS) {
  return Object.values(budgets).reduce((s, v) => s + v, 0);
}
