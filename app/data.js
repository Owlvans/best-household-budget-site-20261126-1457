// HomeLedger sample household data — the Miller family, November 2026.
// Every figure shown on the site is computed from this one dataset by
// store.js, so the dashboard, budget, transactions and insights pages
// can never disagree with each other.

export const HOUSEHOLD = {
  familyName: 'The Miller Family',
  monthLabel: 'November 2026',
  monthKey: '2026-11',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', limit: 1450 },
  { id: 'groceries', name: 'Groceries', limit: 650 },
  { id: 'utilities', name: 'Utilities', limit: 280 },
  { id: 'transport', name: 'Transport', limit: 320 },
  { id: 'dining', name: 'Dining Out', limit: 240 },
  { id: 'health', name: 'Health', limit: 180 },
  { id: 'kids', name: 'Kids', limit: 260 },
  { id: 'fun', name: 'Fun & Leisure', limit: 150 },
  { id: 'other', name: 'Other', limit: 120 },
];

export const INCOME = [
  { id: 'inc-1', date: '2026-11-01', source: 'Salary — Alex Miller (design studio)', amount: 3250 },
  { id: 'inc-2', date: '2026-11-15', source: 'Salary — Sam Miller (school district)', amount: 1600 },
];

// Expense transactions for November 2026. Amounts are positive dollars;
// store.js sums them per category and in total.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Rent — 14 Maple Street', category: 'housing', amount: 1400 },
  { id: 't02', date: '2026-11-01', description: 'Monthly transit passes (x2)', category: 'transport', amount: 84 },
  { id: 't03', date: '2026-11-02', description: 'Weekly shop — Market Basket', category: 'groceries', amount: 186 },
  { id: 't04', date: '2026-11-03', description: 'Internet — fibre broadband', category: 'utilities', amount: 69 },
  { id: 't05', date: '2026-11-04', description: 'Fuel — family car', category: 'transport', amount: 58 },
  { id: 't06', date: '2026-11-05', description: 'Electricity bill — October usage', category: 'utilities', amount: 112 },
  { id: 't07', date: '2026-11-06', description: 'Pharmacy — prescriptions', category: 'health', amount: 34 },
  { id: 't08', date: '2026-11-07', description: 'Pizza night at home', category: 'dining', amount: 46 },
  { id: 't09', date: '2026-11-08', description: 'School supplies — notebooks & pens', category: 'kids', amount: 56 },
  { id: 't10', date: '2026-11-09', description: 'Weekly shop — Fresh Market', category: 'groceries', amount: 142 },
  { id: 't11', date: '2026-11-10', description: 'Streaming — family plan', category: 'fun', amount: 17 },
  { id: 't12', date: '2026-11-11', description: 'Sushi dinner — anniversary', category: 'dining', amount: 84 },
  { id: 't13', date: '2026-11-12', description: 'Water & sewer bill', category: 'utilities', amount: 48 },
  { id: 't14', date: '2026-11-13', description: 'Dentist — check-up co-pay', category: 'health', amount: 75 },
  { id: 't15', date: '2026-11-14', description: 'Parking — city centre', category: 'transport', amount: 18 },
  { id: 't16', date: '2026-11-15', description: 'Piano lesson — Lily', category: 'kids', amount: 90 },
  { id: 't17', date: '2026-11-16', description: 'Weekly shop — grocery run', category: 'groceries', amount: 98 },
  { id: 't18', date: '2026-11-17', description: 'Coffee shop — work meet-up', category: 'dining', amount: 38 },
  { id: 't19', date: '2026-11-18', description: 'Fuel — family car', category: 'transport', amount: 52 },
  { id: 't20', date: '2026-11-19', description: 'Movie tickets — family of four', category: 'fun', amount: 32 },
  { id: 't21', date: '2026-11-20', description: 'Kids shoes — Ben', category: 'kids', amount: 68 },
  { id: 't22', date: '2026-11-21', description: 'Brunch — weekend with grandparents', category: 'dining', amount: 52 },
  { id: 't23', date: '2026-11-22', description: 'Vitamins & supplements', category: 'health', amount: 22 },
  { id: 't24', date: '2026-11-23', description: 'Farmers market — vegetables & eggs', category: 'groceries', amount: 64 },
  { id: 't25', date: '2026-11-24', description: 'Board game — family game night', category: 'fun', amount: 44 },
  { id: 't26', date: '2026-11-24', description: 'Household supplies — cleaning & laundry', category: 'other', amount: 41 },
  { id: 't27', date: '2026-11-25', description: 'Takeaway — Thai green curry', category: 'dining', amount: 48 },
  { id: 't28', date: '2026-11-25', description: 'Birthday gift — neighbour', category: 'other', amount: 35 },
  { id: 't29', date: '2026-11-25', description: 'Postage & parcel', category: 'other', amount: 12 },
];

export const BILLS = [
  { id: 'b1', name: 'Rent — 14 Maple Street', due: '2026-12-01', amount: 1400, autopay: true, paid: false },
  { id: 'b2', name: 'Electricity — November usage', due: '2026-11-28', amount: 118, autopay: false, paid: false },
  { id: 'b3', name: 'Internet — fibre broadband', due: '2026-11-27', amount: 69, autopay: true, paid: true },
  { id: 'b4', name: 'Mobile phones — family plan', due: '2026-11-30', amount: 54, autopay: true, paid: false },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6400, monthly: 300 },
  { id: 'g2', name: 'Family holiday — coast trip', target: 2400, saved: 1350, monthly: 150 },
  { id: 'g3', name: 'New car fund', target: 6000, saved: 1800, monthly: 200 },
];
