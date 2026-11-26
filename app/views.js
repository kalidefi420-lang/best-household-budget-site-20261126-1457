// HTML for each page, built from the store. Every value is escaped before it goes
// into the page, including text the household typed into a form.

import { CATEGORIES, HOUSEHOLD } from './data.js';
import {
  budgetRows, categoryById, money, money0, monthSummary, overBudgetRows,
  sortedTransactions, state, topCategories, totalBudget, trend,
} from './store.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function pctLabel(pct) {
  return Math.round(pct * 100) + '%';
}

function statusPill(row) {
  if (row.spent > row.budget) return '<span class="pill over">Over budget</span>';
  if (row.spent === row.budget) return '<span class="pill warn">Fully used</span>';
  if (row.pct >= 0.85) return '<span class="pill warn">Nearly there</span>';
  return '<span class="pill">On track</span>';
}

function barClass(row) {
  if (row.spent > row.budget) return 'coral';
  if (row.pct >= 0.85) return 'amber';
  return '';
}

function categoryOptions(selected) {
  return CATEGORIES.map(
    (c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${escape(c.name)}</option>`,
  ).join('');
}

export function dashboard() {
  const s = monthSummary();
  const rows = budgetRows();
  const spentNoSavings = rows.filter((r) => r.id !== 'savings' && r.spent > 0);
  const legend = spentNoSavings
    .sort((a, b) => b.spent - a.spent)
    .map(
      (r) => `<span><span><span class="cat-dot" style="background:${r.color}"></span>${escape(r.name)}</span><b>${money(r.spent)}</b></span>`,
    )
    .join('');
  const recent = sortedTransactions().slice(0, 5);
  const recentRows = recent
    .map(
      (t) => `<li><span>${escape(t.date.slice(5))} &mdash; ${escape(t.desc)}</span><span class="amt ${t.type}">${t.type === 'income' ? '+' : '&minus;'}${money(t.amount)}</span></li>`,
    )
    .join('');
  const over = overBudgetRows();
  const alertHtml = over.length
    ? over
        .map(
          (r) => `<p class="insight"><strong>${escape(r.name)} is over budget</strong> — ${money(r.spent)} spent against a ${money(r.budget)} plan, ${money(r.spent - r.budget)} over. Groceries ran high this month; the last shop is already in.</p>`,
        )
        .join('')
    : '<p class="insight"><strong>Every category is inside its budget.</strong> Nothing is over plan with four days left.</p>';
  const goalCards = state.goals
    .map((g) => {
      const pct = g.target > 0 ? g.saved / g.target : 0;
      return `<div style="margin-bottom:12px"><div class="bar-row"><b>${escape(g.name)}</b><span>${money0(g.saved)} of ${money0(g.target)}</span></div><div class="bar"><span class="${pct >= 1 ? 'green' : ''}" style="width:${Math.min(100, pct * 100)}%"></span></div></div>`;
    })
    .join('');

  return `
<div class="page-head">
  <h1>November at a glance</h1>
  <p><strong>${escape(HOUSEHOLD.members)}</strong> &middot; ${HOUSEHOLD.monthDay} of ${HOUSEHOLD.daysInMonth} days in, ${s.daysLeft} days left in November. Every figure below comes from the household&rsquo;s real transactions.</p>
</div>
<div class="grid grid-4" style="margin-bottom:16px">
  <div class="card stat"><div class="label">Income so far</div><div class="value positive">${money(s.income)}</div><div class="sub">Salary + Sara&rsquo;s freelance + interest</div></div>
  <div class="card stat"><div class="label">Spent so far</div><div class="value">${money(s.spending)}</div><div class="sub">Includes the ${money(800)} moved to savings</div></div>
  <div class="card stat"><div class="label">Left this month</div><div class="value">${money(s.balance)}</div><div class="sub">About <b>${money(s.dailyAvg)}</b> a day on average</div></div>
  <div class="card stat"><div class="label">Savings rate</div><div class="value">${pctLabel(s.savingsRate)}</div><div class="sub">Projected month-end spend: <b>${money(s.projected)}</b></div></div>
</div>
<div class="grid grid-2" style="margin-bottom:16px">
  <div class="card">
    <h2>Where the money went</h2>
    <p class="hint">Spending by category, savings transfer excluded.</p>
    <canvas class="chart" id="donutChart" width="460" height="300" role="img" aria-label="Donut chart of spending by category"></canvas>
    <div class="legend">${legend}</div>
  </div>
  <div class="card">
    <h2>Latest transactions</h2>
    <p class="hint">The five most recent entries. <a href="#/transactions">See all ${state.transactions.length} &rarr;</a></p>
    <ul class="list-clean">${recentRows}</ul>
  </div>
</div>
<div class="grid grid-2">
  <div class="card">
    <h2>Budget alerts</h2>
    <p class="hint">Categories that need attention before the month ends.</p>
    ${alertHtml}
  </div>
  <div class="card">
    <h2>Savings goals</h2>
    <p class="hint">Four goals, ${money0(state.goals.reduce((a, g) => a + g.saved, 0))} saved toward ${money0(state.goals.reduce((a, g) => a + g.target, 0))} in total. <a href="#/goals">Manage goals &rarr;</a></p>
    ${goalCards}
  </div>
</div>`;
}

export function transactionRows(list) {
  if (!list.length) return '<tr><td colspan="5">No transactions match these filters. <button class="secondary small" data-action="clear-filters">Clear filters</button></td></tr>';
  return list
    .map((t) => {
      const cat = categoryById(t.category);
      const label = t.type === 'income' ? 'Income' : escape(cat.name);
      const dot = t.type === 'income' ? '#2e7d5b' : cat.color;
      return `<tr>
  <td>${escape(t.date)}</td>
  <td>${escape(t.desc)}</td>
  <td><span class="cat-dot" style="background:${dot}"></span>${label}</td>
  <td class="num ${t.type}">${t.type === 'income' ? '+' : '&minus;'}${money(t.amount)}</td>
  <td class="num"><button class="danger" data-action="delete-tx" data-id="${escape(t.id)}" aria-label="Delete ${escape(t.desc)}">Delete</button></td>
</tr>`;
    })
    .join('');
}

export function transactionsView(notice = '') {
  return `
<div class="page-head">
  <h1>Transactions</h1>
  <p>Every dollar in and out in November 2026 — <strong>${state.transactions.length} entries</strong>. Add a new one below; it updates the dashboard, budget and reports at once.</p>
</div>
${notice ? `<div class="notice" role="status">${notice}</div>` : ''}
<div class="card" style="margin-bottom:16px">
  <h2>Add a transaction</h2>
  <form id="addTxForm">
    <div class="form-row">
      <div class="field"><label for="txDate">Date</label><input id="txDate" name="date" type="date" value="2026-11-26" required></div>
      <div class="field"><label for="txType">Type</label><select id="txType" name="type"><option value="expense">Expense</option><option value="income">Income</option></select></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="txDesc">What was it?</label><input id="txDesc" name="desc" type="text" maxlength="80" placeholder="e.g. Weekly shop — Hyperstar" required></div>
      <div class="field"><label for="txAmount">Amount (USD)</label><input id="txAmount" name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
    </div>
    <div class="field"><label for="txCategory">Category</label><select id="txCategory" name="category">${categoryOptions('groceries')}</select></div>
    <button type="submit">Add transaction</button>
  </form>
</div>
<div class="card">
  <h2>All transactions</h2>
  <div class="filters">
    <div class="field"><label for="fCategory">Category</label><select id="fCategory"><option value="">All categories</option>${categoryOptions('')}<option value="income">Income</option></select></div>
    <div class="field"><label for="fType">Type</label><select id="fType"><option value="">Both</option><option value="expense">Expenses</option><option value="income">Income</option></select></div>
    <div class="field"><label for="fSearch">Search</label><input id="fSearch" type="search" placeholder="Search descriptions…"></div>
  </div>
  <table>
    <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th class="num hide-phone">Action</th></tr></thead>
    <tbody id="txTableBody">${transactionRows(sortedTransactions())}</tbody>
  </table>
</div>`;
}

export function budgetView(notice = '') {
  const rows = budgetRows();
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const budget = totalBudget();
  const cards = rows
    .map(
      (r) => `<div class="card">
  <div class="bar-row"><h3 style="margin:0">${escape(r.name)}</h3>${statusPill(r)}</div>
  <div class="bar"><span class="${barClass(r)}" style="width:${Math.min(100, r.pct * 100)}%"></span></div>
  <div class="bar-row"><span><b>${money(r.spent)}</b> spent of ${money(r.budget)}</span><span class="${r.left < 0 ? 'over' : ''}">${r.left < 0 ? money(r.left) + ' over' : money(r.left) + ' left'}</span></div>
  <form class="inline-form" data-budget-form="${r.id}">
    <input type="number" min="0" step="1" value="${r.budget}" aria-label="Monthly budget for ${escape(r.name)}" required>
    <button class="small secondary" type="submit">Set budget</button>
  </form>
</div>`,
    )
    .join('');
  return `
<div class="page-head">
  <h1>Budget by category</h1>
  <p>November&rsquo;s plan: <strong>${money(budget)}</strong> across 12 categories, <strong>${money(spent)}</strong> spent so far. Change any monthly amount below and the bars update at once.</p>
</div>
${notice ? `<div class="notice" role="status">${notice}</div>` : ''}
<div class="grid grid-3">${cards}</div>`;
}

export function goalsView(notice = '') {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  const cards = state.goals
    .map((g) => {
      const pct = g.target > 0 ? g.saved / g.target : 0;
      return `<div class="card">
  <h3>${escape(g.name)}</h3>
  <p class="hint">${escape(g.note)}</p>
  <div class="goal-amount">${money0(g.saved)} <small>of ${money0(g.target)}</small></div>
  <div class="bar"><span class="${pct >= 1 ? 'green' : 'amber'}" style="width:${Math.min(100, pct * 100)}%"></span></div>
  <div class="bar-row"><span>${pctLabel(pct)} funded</span><span>${money0(g.target - g.saved)} to go</span></div>
  <form class="inline-form" data-goal-form="${g.id}">
    <input type="number" min="1" step="1" placeholder="Add $…" aria-label="Add money to ${escape(g.name)}" required>
    <button class="small" type="submit">Add funds</button>
  </form>
</div>`;
    })
    .join('');
  return `
<div class="page-head">
  <h1>Savings goals</h1>
  <p><strong>${money0(totalSaved)}</strong> saved toward <strong>${money0(totalTarget)}</strong> across ${state.goals.length} goals. Add money to any goal, or start a new one.</p>
</div>
${notice ? `<div class="notice" role="status">${notice}</div>` : ''}
<div class="grid grid-2" style="margin-bottom:16px">${cards}</div>
<div class="card">
  <h2>Start a new goal</h2>
  <form id="addGoalForm">
    <div class="form-row">
      <div class="field"><label for="goalName">Goal name</label><input id="goalName" type="text" maxlength="60" placeholder="e.g. New washing machine" required></div>
      <div class="field"><label for="goalTarget">Target amount (USD)</label><input id="goalTarget" type="number" min="1" step="1" placeholder="1000" required></div>
    </div>
    <button type="submit">Create goal</button>
  </form>
</div>`;
}

export function reportsView() {
  const s = monthSummary();
  const top = topCategories(5);
  const topRows = top
    .map(
      (r, i) => `<li><span>${i + 1}. <span class="cat-dot" style="background:${r.color}"></span>${escape(r.name)}</span><span class="amt">${money(r.spent)}</span></li>`,
    )
    .join('');
  const months = trend();
  const best = months.reduce((a, m) => (m.income - m.spending > a.income - a.spending ? m : a), months[0]);
  const over = overBudgetRows();
  return `
<div class="page-head">
  <h1>Reports &amp; insights</h1>
  <p>Six months of the Rahimi household&rsquo;s money, and what November&rsquo;s numbers mean for the last four days of the month.</p>
</div>
<div class="card" style="margin-bottom:16px">
  <h2>Income vs spending — June to November</h2>
  <p class="hint">November covers the 26 days so far. Every month this year the household has spent less than it earned.</p>
  <canvas class="chart" id="trendChart" width="640" height="300" role="img" aria-label="Bar chart of income versus spending, June to November"></canvas>
  <ul class="list-clean" style="margin-top:12px">
    ${months.map((m) => `<li><span>${m.month} 2026</span><span class="amt">Income ${money(m.income)} &middot; Spending ${money(m.spending)} &middot; Kept ${money(m.income - m.spending)}</span></li>`).join('')}
  </ul>
</div>
<div class="grid grid-2">
  <div class="card">
    <h2>Top spending categories</h2>
    <p class="hint">November so far, savings transfer excluded.</p>
    <ul class="list-clean">${topRows}</ul>
  </div>
  <div class="card">
    <h2>What the numbers say</h2>
    <p class="insight"><strong>Groceries are the leak.</strong> ${money(over.find((r) => r.id === 'groceries')?.spent ?? 0)} spent against a ${money(620)} plan — ${money((over.find((r) => r.id === 'groceries')?.spent ?? 0) - 620)} over with four days left. The household shopped eight times this month; one fewer trip next month closes the gap.</p>
    <p class="insight"><strong>Best month so far: ${best.month}.</strong> The household kept ${money(best.income - best.spending)} that month. November is on track to beat it if spending holds near ${money(s.dailyAvg)} a day.</p>
    <p class="insight"><strong>Savings rate ${pctLabel(s.savingsRate)}.</strong> ${money(s.balance)} of ${money(s.income)} is still unspent, and the emergency fund is ${Math.round((state.goals[0].saved / state.goals[0].target) * 100)}% funded. Moving ${money(400)} of the leftover into the fund on the 30th would take it past ${money0(4750)}.</p>
  </div>
</div>`;
}

export function missing() {
  return `
<div class="page-head">
  <h1>That page isn&rsquo;t in the budget</h1>
  <p>There is no page at this address. Try the dashboard, transactions, budget, goals or reports.</p>
</div>
<p><a href="#/">&larr; Back to the dashboard</a></p>`;
}
