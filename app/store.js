// HomeLedger store — holds the household state and computes every
// number the site displays. Views never hard-code a total: they ask
// here, so all pages always agree.

import { HOUSEHOLD, CATEGORIES, INCOME, TRANSACTIONS, BILLS, GOALS } from './data.js';

let nextId = 100;

export const state = {
  household: { ...HOUSEHOLD },
  categories: CATEGORIES.map((c) => ({ ...c })),
  income: INCOME.map((i) => ({ ...i })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
};

export function money(amount) {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount * 100) / 100);
  const text = abs % 1 === 0 ? String(abs) : abs.toFixed(2);
  return sign + '$' + text.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function totalIncome() {
  return state.income.reduce((sum, i) => sum + i.amount, 0);
}

export function totalSpent() {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudget() {
  return state.categories.reduce((sum, c) => sum + c.limit, 0);
}

export function leftToSpend() {
  return totalBudget() - totalSpent();
}

export function unspentIncome() {
  return totalIncome() - totalSpent();
}

export function savingsRate() {
  const income = totalIncome();
  return income === 0 ? 0 : ((income - totalSpent()) / income) * 100;
}

export function spentByCategory(categoryId) {
  return state.transactions
    .filter((t) => t.category === categoryId)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function categoryRows() {
  return state.categories.map((c) => {
    const spent = spentByCategory(c.id);
    return {
      ...c,
      spent,
      remaining: c.limit - spent,
      pct: c.limit === 0 ? 0 : (spent / c.limit) * 100,
      over: spent > c.limit,
    };
  });
}

export function committedBills() {
  return state.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function upcomingBills() {
  return [...state.bills].sort((a, b) => a.due.localeCompare(b.due));
}

export function recentTransactions(count) {
  return [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, count);
}

export function transactionsByDate() {
  const sorted = [...state.transactions].sort(
    (a, b) => b.date.localeCompare(a.date) || a.description.localeCompare(b.description),
  );
  const groups = [];
  for (const t of sorted) {
    const last = groups[groups.length - 1];
    if (last && last.date === t.date) last.items.push(t);
    else groups.push({ date: t.date, items: [t] });
  }
  return groups;
}

export function topExpenses(count) {
  return [...state.transactions].sort((a, b) => b.amount - a.amount).slice(0, count);
}

export function spendingByWeek() {
  const weeks = [
    { label: 'Week 1 · 1–7 Nov', total: 0 },
    { label: 'Week 2 · 8–14 Nov', total: 0 },
    { label: 'Week 3 · 15–21 Nov', total: 0 },
    { label: 'Week 4 · 22–30 Nov', total: 0 },
  ];
  for (const t of state.transactions) {
    const day = Number(t.date.slice(8, 10));
    const idx = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
    weeks[idx].total += t.amount;
  }
  return weeks;
}

export function daysCovered() {
  let max = 1;
  for (const t of state.transactions) max = Math.max(max, Number(t.date.slice(8, 10)));
  return max;
}

export function averagePerDay() {
  return totalSpent() / daysCovered();
}

export function goalRows() {
  return state.goals.map((g) => ({
    ...g,
    pct: g.target === 0 ? 0 : (g.saved / g.target) * 100,
    remaining: g.target - g.saved,
    monthsLeft: g.monthly > 0 ? Math.ceil((g.target - g.saved) / g.monthly) : 0,
  }));
}

export function insights() {
  const rows = categoryRows();
  const biggest = [...rows].sort((a, b) => b.spent - a.spent)[0];
  const over = rows.filter((r) => r.over);
  const spent = totalSpent();
  const notes = [];
  notes.push(
    biggest.name + ' is the biggest category at ' + money(biggest.spent) + ' — ' +
    Math.round((biggest.spent / spent) * 100) + '% of all spending this month.',
  );
  if (over.length > 0) {
    const o = over[0];
    notes.push(
      o.name + ' is ' + money(o.spent - o.limit) + ' over its ' + money(o.limit) +
      ' limit. Trimming one meal out a week would bring it back in line.',
    );
  }
  notes.push(
    'At ' + money(averagePerDay()) + ' a day on average, the Millers are on track to keep ' +
    money(unspentIncome()) + ' of their ' + money(totalIncome()) + ' income this month.',
  );
  return notes;
}

// --- Mutations used by the working controls -------------------------------

export function addTransaction({ description, category, amount, date, kind }) {
  const id = 't' + String(nextId++);
  if (kind === 'income') {
    state.income.push({ id, date, source: description, amount });
  } else {
    state.transactions.push({ id, date, description, category, amount });
  }
  return id;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  state.income = state.income.filter((i) => i.id !== id);
}

export function setCategoryLimit(categoryId, limit) {
  const cat = state.categories.find((c) => c.id === categoryId);
  if (cat && Number.isFinite(limit) && limit >= 0) cat.limit = limit;
}

export function toggleBillPaid(billId) {
  const bill = state.bills.find((b) => b.id === billId);
  if (bill) bill.paid = !bill.paid;
}

export function addGoalContribution(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (goal && Number.isFinite(amount) && amount > 0) goal.saved += amount;
}

export function categoryName(categoryId) {
  const cat = state.categories.find((c) => c.id === categoryId);
  return cat ? cat.name : categoryId;
}

export function prettyDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return Number(parts[2]) + ' ' + months[Number(parts[1]) - 1] + ' ' + parts[0];
}
