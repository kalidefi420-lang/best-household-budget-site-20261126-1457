// Router and wiring for the Rahimi Household Budget site.
//
//   #/                dashboard
//   #/transactions    list + add form + filters
//   #/budget          category budgets, editable
//   #/goals           savings goals
//   #/reports         six-month trend and insights
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { drawDonut, drawTrend } from './charts.js';
import { addGoal, addToGoal, addTransaction, deleteTransaction, setBudget, sortedTransactions, state, trend } from './store.js';
import { budgetView, dashboard, goalsView, missing, reportsView, transactionRows, transactionsView } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.main-nav a')];

let notice = '';
let filters = { category: '', type: '', search: '' };

function currentRoute() {
  const hash = location.hash || '#/';
  if (hash === '#/' || hash === '#') return 'dashboard';
  const m = hash.match(/^#\/(transactions|budget|goals|reports)/);
  return m ? m[1] : 'missing';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === route));
  if (route === 'dashboard') {
    document.title = 'Rahimi Household Budget — November 2026';
    app.innerHTML = dashboard();
    drawDonut(document.getElementById('donutChart'));
  } else if (route === 'transactions') {
    document.title = 'Transactions | Rahimi Household Budget';
    app.innerHTML = transactionsView(notice);
    notice = '';
    wireTransactionForm();
    wireFilters();
  } else if (route === 'budget') {
    document.title = 'Budget by category | Rahimi Household Budget';
    app.innerHTML = budgetView(notice);
    notice = '';
  } else if (route === 'goals') {
    document.title = 'Savings goals | Rahimi Household Budget';
    app.innerHTML = goalsView(notice);
    notice = '';
    wireGoalForm();
  } else if (route === 'reports') {
    document.title = 'Reports & insights | Rahimi Household Budget';
    app.innerHTML = reportsView();
    drawTrend(document.getElementById('trendChart'), trend());
  } else {
    document.title = 'Not found | Rahimi Household Budget';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function filteredTransactions() {
  const q = filters.search.trim().toLowerCase();
  return sortedTransactions().filter((t) => {
    if (filters.category && t.category !== filters.category && !(filters.category === 'income' && t.type === 'income')) return false;
    if (filters.type && t.type !== filters.type) return false;
    if (q && !t.desc.toLowerCase().includes(q) && !t.date.includes(q)) return false;
    return true;
  });
}

function applyFilters() {
  const body = document.getElementById('txTableBody');
  if (body) body.innerHTML = transactionRows(filteredTransactions());
}

function wireTransactionForm() {
  const form = document.getElementById('addTxForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const desc = String(data.get('desc') || '').trim();
    const date = String(data.get('date') || '2026-11-26');
    if (!desc || !Number.isFinite(amount) || amount <= 0) return;
    addTransaction({
      date,
      desc,
      category: String(data.get('category') || 'misc'),
      type: data.get('type') === 'income' ? 'income' : 'expense',
      amount: Math.round(amount * 100) / 100,
    });
    notice = `Added “${desc}” — $${amount.toFixed(2)}. Totals on every page are updated.`;
    render();
  });
}

function wireFilters() {
  const cat = document.getElementById('fCategory');
  const type = document.getElementById('fType');
  const search = document.getElementById('fSearch');
  if (cat) {
    cat.value = filters.category;
    cat.addEventListener('change', () => { filters.category = cat.value; applyFilters(); });
  }
  if (type) {
    type.value = filters.type;
    type.addEventListener('change', () => { filters.type = type.value; applyFilters(); });
  }
  if (search) {
    search.value = filters.search;
    search.addEventListener('input', () => { filters.search = search.value; applyFilters(); });
  }
}

// One delegated listener handles every button and inline form on every page.
app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'delete-tx') {
    const row = sortedTransactions().find((t) => t.id === btn.dataset.id);
    if (row && deleteTransaction(row.id)) {
      notice = `Deleted “${row.desc}” (${row.date}).`;
      render();
    }
  } else if (btn.dataset.action === 'clear-filters') {
    filters = { category: '', type: '', search: '' };
    render();
  }
});

app.addEventListener('submit', (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.dataset.budgetForm) {
    e.preventDefault();
    const input = form.querySelector('input');
    const amount = Number(input.value);
    if (Number.isFinite(amount) && amount >= 0) {
      setBudget(form.dataset.budgetForm, Math.round(amount));
      notice = 'Budget updated.';
      render();
    }
  } else if (form.dataset.goalForm) {
    e.preventDefault();
    const input = form.querySelector('input');
    const amount = Number(input.value);
    if (Number.isFinite(amount) && amount > 0) {
      const goal = state.goals.find((g) => g.id === form.dataset.goalForm);
      addToGoal(form.dataset.goalForm, amount);
      notice = goal ? `Added $${amount.toFixed(2)} to “${goal.name}”.` : 'Goal updated.';
      render();
    }
  }
});

function wireGoalForm() {
  const form = document.getElementById('addGoalForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('goalName').value.trim();
    const target = Number(document.getElementById('goalTarget').value);
    if (!name || !Number.isFinite(target) || target <= 0) return;
    addGoal(name, Math.round(target));
    notice = `Goal “${name}” created with a $${Math.round(target).toLocaleString('en-US')} target.`;
    render();
  });
}

window.addEventListener('hashchange', render);
render();
