// Household budget store: loads the seeded figures, keeps edits in localStorage,
// and computes every total the views show. No network, no other storage.

import { CATEGORIES, HOUSEHOLD, MONTH_TREND, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'rahimi-budget-v1';

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = readStored() ?? seedState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the site keeps working for this visit.
  }
}

export function resetToSeed() {
  const fresh = seedState();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  saveState();
}

export function money(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(Number(n)).toLocaleString('en-US');
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, name: 'Other', color: '#9a9a9a' };
}

export function totalIncome() {
  return state.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
}

export function totalSpending() {
  return state.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(id) {
  return state.transactions
    .filter((t) => t.type === 'expense' && t.category === id)
    .reduce((s, t) => s + t.amount, 0);
}

export function totalBudget() {
  return Object.values(state.budgets).reduce((s, b) => s + b, 0);
}

export function budgetRows() {
  return CATEGORIES.map((c) => {
    const spent = spentByCategory(c.id);
    const budget = state.budgets[c.id] ?? c.budget;
    return { ...c, budget, spent, left: budget - spent, pct: budget > 0 ? spent / budget : 0 };
  });
}

export function overBudgetRows() {
  return budgetRows().filter((r) => r.spent > r.budget);
}

export function sortedTransactions() {
  return [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function addTransaction({ date, desc, category, type, amount }) {
  const id = 'u' + Date.now().toString(36);
  state.transactions.push({ id, date, desc, category, type, amount });
  saveState();
  return id;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i >= 0) {
    state.transactions.splice(i, 1);
    saveState();
    return true;
  }
  return false;
}

export function setBudget(categoryId, amount) {
  state.budgets[categoryId] = amount;
  saveState();
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, Math.max(0, goal.saved + amount));
  saveState();
  return true;
}

export function addGoal(name, target) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, name, note: 'Added by the household.', target, saved: 0 });
  saveState();
  return id;
}

export function monthSummary() {
  const income = totalIncome();
  const spending = totalSpending();
  const balance = income - spending;
  const daysLeft = HOUSEHOLD.daysInMonth - HOUSEHOLD.monthDay;
  const dailyAvg = HOUSEHOLD.monthDay > 0 ? spending / HOUSEHOLD.monthDay : 0;
  const projected = spending + dailyAvg * daysLeft;
  return { income, spending, balance, daysLeft, dailyAvg, projected, savingsRate: income > 0 ? balance / income : 0 };
}

export function trend() {
  return MONTH_TREND;
}

export function topCategories(n = 5) {
  return budgetRows()
    .filter((r) => r.id !== 'savings')
    .sort((a, b) => b.spent - a.spent)
    .slice(0, n);
}
