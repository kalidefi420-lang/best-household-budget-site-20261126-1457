// Seeded figures for the Rahimi household, November 2026 (USD).
// Sara, Kian and Ava Rahimi. All amounts are real figures for this household;
// the store keeps them in localStorage once the household edits anything.

export const HOUSEHOLD = {
  name: 'Rahimi household',
  members: 'Sara, Kian & Ava Rahimi',
  month: 'November 2026',
  currency: 'USD',
  monthDay: 26,
  daysInMonth: 30,
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#14524d', budget: 1450 },
  { id: 'groceries', name: 'Groceries', color: '#e8a13a', budget: 620 },
  { id: 'transport', name: 'Transport', color: '#5b8c8a', budget: 310 },
  { id: 'utilities', name: 'Utilities', color: '#7a9e7e', budget: 240 },
  { id: 'dining', name: 'Dining out', color: '#c65b4e', budget: 180 },
  { id: 'entertainment', name: 'Entertainment', color: '#8a6fb8', budget: 120 },
  { id: 'health', name: 'Health', color: '#4a90a4', budget: 160 },
  { id: 'education', name: 'Education', color: '#b7791f', budget: 200 },
  { id: 'clothing', name: 'Clothing', color: '#d67ba8', budget: 90 },
  { id: 'household', name: 'Household', color: '#8c7a5b', budget: 140 },
  { id: 'savings', name: 'Savings', color: '#2e7d5b', budget: 800 },
  { id: 'misc', name: 'Miscellaneous', color: '#9a9a9a', budget: 110 },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Kian — monthly salary (Nov)', category: 'income', type: 'income', amount: 4850 },
  { id: 't02', date: '2026-11-01', desc: 'Rent — 2-bed flat, Vanak', category: 'housing', type: 'expense', amount: 1450 },
  { id: 't03', date: '2026-11-01', desc: 'Auto-transfer to savings account', category: 'savings', type: 'expense', amount: 800 },
  { id: 't04', date: '2026-11-02', desc: 'Weekly shop — Hyperstar', category: 'groceries', type: 'expense', amount: 86.4 },
  { id: 't05', date: '2026-11-03', desc: 'Metro cards — Sara & Kian', category: 'transport', type: 'expense', amount: 48 },
  { id: 't06', date: '2026-11-04', desc: 'Electricity bill', category: 'utilities', type: 'expense', amount: 86.2 },
  { id: 't07', date: '2026-11-05', desc: 'Weekly shop — fruit & veg market', category: 'groceries', type: 'expense', amount: 112.75 },
  { id: 't08', date: '2026-11-05', desc: 'Pharmacy — Ava cold medicine', category: 'health', type: 'expense', amount: 42.3 },
  { id: 't09', date: '2026-11-06', desc: 'Home internet — monthly', category: 'utilities', type: 'expense', amount: 45 },
  { id: 't10', date: '2026-11-07', desc: 'Sara — freelance logo design', category: 'income', type: 'income', amount: 1240 },
  { id: 't11', date: '2026-11-07', desc: 'Dinner out — Italian place, Vanak', category: 'dining', type: 'expense', amount: 64.5 },
  { id: 't12', date: '2026-11-08', desc: 'Fuel — Kian car', category: 'transport', type: 'expense', amount: 52.3 },
  { id: 't13', date: '2026-11-08', desc: 'Ava — piano lesson (4 weeks)', category: 'education', type: 'expense', amount: 60 },
  { id: 't14', date: '2026-11-09', desc: 'Weekly shop — Hyperstar', category: 'groceries', type: 'expense', amount: 74.2 },
  { id: 't15', date: '2026-11-09', desc: 'Cleaning supplies', category: 'household', type: 'expense', amount: 31.2 },
  { id: 't16', date: '2026-11-10', desc: 'Cinema — family film night', category: 'entertainment', type: 'expense', amount: 34 },
  { id: 't17', date: '2026-11-11', desc: 'Water bill', category: 'utilities', type: 'expense', amount: 32.4 },
  { id: 't18', date: '2026-11-12', desc: 'Weekly shop — butcher & bakery', category: 'groceries', type: 'expense', amount: 98.5 },
  { id: 't19', date: '2026-11-12', desc: 'Dentist — Kian check-up', category: 'health', type: 'expense', amount: 95 },
  { id: 't20', date: '2026-11-12', desc: 'Birthday gift — Sara’s mother', category: 'misc', type: 'expense', amount: 35 },
  { id: 't21', date: '2026-11-13', desc: 'Café — Sara & client meeting', category: 'dining', type: 'expense', amount: 28.4 },
  { id: 't22', date: '2026-11-14', desc: 'Fuel — Kian car', category: 'transport', type: 'expense', amount: 49.8 },
  { id: 't23', date: '2026-11-14', desc: 'Ava — winter jacket', category: 'clothing', type: 'expense', amount: 68 },
  { id: 't24', date: '2026-11-15', desc: 'Bank interest — savings account', category: 'income', type: 'income', amount: 38 },
  { id: 't25', date: '2026-11-15', desc: 'Streaming subscription', category: 'entertainment', type: 'expense', amount: 14.99 },
  { id: 't26', date: '2026-11-16', desc: 'Weekly shop — Hyperstar', category: 'groceries', type: 'expense', amount: 121.3 },
  { id: 't27', date: '2026-11-16', desc: 'Books — Ava reading list', category: 'education', type: 'expense', amount: 38.4 },
  { id: 't28', date: '2026-11-17', desc: 'Taxi — rainy evening', category: 'transport', type: 'expense', amount: 18.5 },
  { id: 't29', date: '2026-11-17', desc: 'Light bulbs & small tools', category: 'household', type: 'expense', amount: 46.8 },
  { id: 't30', date: '2026-11-18', desc: 'Mobile plans — Sara & Kian', category: 'utilities', type: 'expense', amount: 39.9 },
  { id: 't31', date: '2026-11-19', desc: 'Weekly shop — fruit & veg market', category: 'groceries', type: 'expense', amount: 88.9 },
  { id: 't32', date: '2026-11-19', desc: 'Vitamins & supplements', category: 'health', type: 'expense', amount: 18.75 },
  { id: 't33', date: '2026-11-20', desc: 'Metro top-up — Kian', category: 'transport', type: 'expense', amount: 24 },
  { id: 't34', date: '2026-11-20', desc: 'Haircut — Kian', category: 'misc', type: 'expense', amount: 28 },
  { id: 't35', date: '2026-11-21', desc: 'Sara — freelance website build', category: 'income', type: 'income', amount: 700 },
  { id: 't36', date: '2026-11-21', desc: 'Board game — family night', category: 'entertainment', type: 'expense', amount: 28.5 },
  { id: 't37', date: '2026-11-22', desc: 'Pizza night — delivery', category: 'dining', type: 'expense', amount: 41.75 },
  { id: 't38', date: '2026-11-23', desc: 'Weekly shop — Hyperstar', category: 'groceries', type: 'expense', amount: 104.6 },
  { id: 't39', date: '2026-11-23', desc: 'Online course — Sara UX design', category: 'education', type: 'expense', amount: 49 },
  { id: 't40', date: '2026-11-24', desc: 'Fuel — Kian car', category: 'transport', type: 'expense', amount: 55.6 },
  { id: 't41', date: '2026-11-24', desc: 'Kian — shirts & socks', category: 'clothing', type: 'expense', amount: 24.5 },
  { id: 't42', date: '2026-11-25', desc: 'Weekly shop — fruit & veg market', category: 'groceries', type: 'expense', amount: 57.45 },
  { id: 't43', date: '2026-11-25', desc: 'Café — Sara & Ava', category: 'dining', type: 'expense', amount: 19.8 },
  { id: 't44', date: '2026-11-26', desc: 'Towels & bathroom basics', category: 'household', type: 'expense', amount: 28.9 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Six months of essentials, kept in the savings account.', target: 6000, saved: 4350 },
  { id: 'g2', name: 'Caspian coast family trip', note: 'A week by the sea in July 2027 — hotel, fuel and food.', target: 2400, saved: 1150 },
  { id: 'g3', name: 'New laptop for Sara', note: 'Sara’s freelance work needs a faster machine by spring.', target: 1300, saved: 640 },
  { id: 'g4', name: 'Ava’s school fund', note: 'Next school year’s fees, books and activities.', target: 1000, saved: 320 },
];

// Income vs spending (including the savings transfer) for the last six months.
export const MONTH_TREND = [
  { month: 'Jun', income: 6410, spending: 4980 },
  { month: 'Jul', income: 6720, spending: 5140 },
  { month: 'Aug', income: 6590, spending: 5320 },
  { month: 'Sep', income: 6810, spending: 4870 },
  { month: 'Oct', income: 6940, spending: 5060 },
  { month: 'Nov', income: 6828, spending: 4244 },
];
