// HomeLedger views — one renderer per page. Every figure comes from
// store.js computations over the single dataset in data.js.

import {
  state, money, totalIncome, totalSpent, totalBudget, leftToSpend,
  savingsRate, categoryRows, committedBills, upcomingBills,
  recentTransactions, transactionsByDate, topExpenses, spendingByWeek,
  averagePerDay, daysCovered, goalRows, insights, categoryName, prettyDate,
} from './store.js';
import { weeklyBarChart, categoryShareChart } from './charts.js';

function barRow(row) {
  const width = Math.min(row.pct, 100);
  const cls = row.over ? 'bar-fill over' : 'bar-fill';
  const note = row.over
    ? '<span class="over-text">Over by ' + money(row.spent - row.limit) + '</span>'
    : '<span class="muted">' + money(row.remaining) + ' left</span>';
  return '<div class="bar-row"><div class="bar-head"><strong>' + row.name + '</strong>' +
    '<span>' + money(row.spent) + ' of ' + money(row.limit) + '</span></div>' +
    '<div class="bar-track"><div class="' + cls + '" style="width:' + width + '%"></div></div>' +
    '<div class="bar-note">' + note + '</div></div>';
}

export function dashboardView() {
  const rows = categoryRows();
  const recent = recentTransactions(6);
  const bills = upcomingBills();
  const committed = committedBills();
  const recentHtml = recent.map((t) =>
    '<li><span class="tx-main"><strong>' + t.description + '</strong><small>' + categoryName(t.category) + ' · ' + prettyDate(t.date) + '</small></span>' +
    '<span class="tx-amount">-' + money(t.amount) + '</span></li>').join('');
  const billsHtml = bills.map((b) =>
    '<li><span class="tx-main"><strong>' + b.name + '</strong><small>Due ' + prettyDate(b.due) + (b.autopay ? ' · Autopay' : ' · Manual pay') + '</small></span>' +
    '<span class="tx-amount">' + money(b.amount) + '</span>' +
    '<span class="badge ' + (b.paid ? 'badge-paid' : 'badge-due') + '">' + (b.paid ? 'Paid' : 'Unpaid') + '</span></li>').join('');
  return '<section class="hero"><h1>' + state.household.monthLabel + ' at a glance</h1>' +
    '<p class="lede">The Miller family budget book — every number below is worked out from the same ' +
    state.transactions.length + ' transactions, so the pages always agree.</p></section>' +
    '<section class="cards">' +
    '<article class="card"><h2>Income</h2><p class="big">' + money(totalIncome()) + '</p><p class="muted">Two pay entries this month</p></article>' +
    '<article class="card"><h2>Spent</h2><p class="big">' + money(totalSpent()) + '</p><p class="muted">Across ' + state.categories.length + ' categories</p></article>' +
    '<article class="card"><h2>Left to spend</h2><p class="big">' + money(leftToSpend()) + '</p><p class="muted">Of a ' + money(totalBudget()) + ' monthly budget</p></article>' +
    '<article class="card"><h2>Savings rate</h2><p class="big">' + savingsRate().toFixed(1) + '%</p><p class="muted">' + money(totalIncome() - totalSpent()) + ' kept from income</p></article>' +
    '</section>' +
    '<section class="panel"><h2>Budget by category</h2>' + rows.map(barRow).join('') +
    '<p class="panel-link"><a href="#/budget">Open the budget planner →</a></p></section>' +
    '<div class="two-col"><section class="panel"><h2>Recent transactions</h2><ul class="tx-list">' + recentHtml + '</ul>' +
    '<p class="panel-link"><a href="#/transactions">See all transactions →</a></p></section>' +
    '<section class="panel"><h2>Upcoming bills</h2><ul class="tx-list">' + billsHtml + '</ul>' +
    '<p class="muted">Committed money still to pay: <strong>' + money(committed) + '</strong></p>' +
    '<p class="panel-link"><a href="#/bills">Manage bills →</a></p></section></div>';
}

export function budgetView() {
  const rows = categoryRows();
  const html = rows.map((row) =>
    '<article class="budget-row' + (row.over ? ' is-over' : '') + '">' +
    '<div class="budget-head"><h3>' + row.name + '</h3>' +
    '<span class="budget-nums">' + money(row.spent) + ' spent · ' + (row.over
      ? '<strong class="over-text">' + money(row.spent - row.limit) + ' over budget</strong>'
      : money(row.remaining) + ' remaining') + '</span></div>' +
    '<div class="bar-track"><div class="bar-fill' + (row.over ? ' over' : '') + '" style="width:' + Math.min(row.pct, 100) + '%"></div></div>' +
    '<div class="budget-controls"><label>Monthly limit ' +
    '<input type="number" min="0" step="10" value="' + row.limit + '" data-limit-input="' + row.id + '" aria-label="Monthly limit for ' + row.name + '"></label>' +
    '<input type="range" min="0" max="1600" step="10" value="' + row.limit + '" data-limit-slider="' + row.id + '" aria-label="Limit slider for ' + row.name + '">' +
    '<span class="muted">' + row.pct.toFixed(0) + '% used</span></div></article>').join('');
  return '<section class="hero"><h1>Budget planner</h1>' +
    '<p class="lede">Set a monthly limit for each category. Move a slider or type a new limit and the dashboard, totals and warnings update at once. Dining Out is over budget this month — that is the warning state working.</p></section>' +
    '<section class="cards"><article class="card"><h2>Total budget</h2><p class="big">' + money(totalBudget()) + '</p></article>' +
    '<article class="card"><h2>Total spent</h2><p class="big">' + money(totalSpent()) + '</p></article>' +
    '<article class="card"><h2>Left to spend</h2><p class="big">' + money(leftToSpend()) + '</p></article></section>' +
    '<section class="panel">' + html + '</section>';
}

export function transactionsView() {
  const groups = transactionsByDate();
  const options = state.categories.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join('');
  const groupsHtml = groups.map((g) =>
    '<h3 class="date-head">' + prettyDate(g.date) + '</h3><ul class="tx-list">' +
    g.items.map((t) =>
      '<li><span class="tx-main"><strong>' + t.description + '</strong><small>' + categoryName(t.category) + '</small></span>' +
      '<span class="tx-amount">-' + money(t.amount) + '</span>' +
      '<button type="button" class="btn-small" data-delete-tx="' + t.id + '">Delete</button></li>').join('') + '</ul>').join('');
  const incomeHtml = state.income.map((i) =>
    '<li><span class="tx-main"><strong>' + i.source + '</strong><small>' + prettyDate(i.date) + '</small></span>' +
    '<span class="tx-amount income">+' + money(i.amount) + '</span></li>').join('');
  return '<section class="hero"><h1>Transactions</h1>' +
    '<p class="lede">' + state.transactions.length + ' expenses totalling ' + money(totalSpent()) + ' in ' + state.household.monthLabel +
    '. Add one below and the dashboard and budget pages change immediately.</p></section>' +
    '<section class="panel"><h2>Add a transaction</h2>' +
    '<form id="add-tx-form" class="tx-form">' +
    '<label>Description <input type="text" name="description" required placeholder="e.g. Weekly shop"></label>' +
    '<label>Category <select name="category">' + options + '</select></label>' +
    '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" required placeholder="0.00"></label>' +
    '<label>Date <input type="date" name="date" value="2026-11-26" required></label>' +
    '<label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>' +
    '<button type="submit" class="btn-primary">Add transaction</button></form></section>' +
    '<section class="panel"><h2>Income</h2><ul class="tx-list">' + incomeHtml + '</ul></section>' +
    '<section class="panel"><h2>All expenses by date</h2>' + groupsHtml + '</section>';
}

export function billsView() {
  const committed = committedBills();
  const html = state.bills.map((b) =>
    '<article class="bill-row"><div class="tx-main"><h3>' + b.name + '</h3>' +
    '<p class="muted">Due ' + prettyDate(b.due) + ' · ' + (b.autopay ? 'Autopay on' : 'Pay manually') + '</p></div>' +
    '<span class="tx-amount">' + money(b.amount) + '</span>' +
    '<span class="badge ' + (b.paid ? 'badge-paid' : 'badge-due') + '">' + (b.paid ? 'Paid' : 'Unpaid') + '</span>' +
    '<button type="button" class="btn-small" data-toggle-bill="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></article>').join('');
  return '<section class="hero"><h1>Bills & recurring payments</h1>' +
    '<p class="lede">The bills the household must still cover. Mark one paid and the committed money on the dashboard drops by its amount.</p></section>' +
    '<section class="cards"><article class="card"><h2>Committed (unpaid)</h2><p class="big">' + money(committed) + '</p></article>' +
    '<article class="card"><h2>Bills listed</h2><p class="big">' + state.bills.length + '</p></article>' +
    '<article class="card"><h2>Income left after bills</h2><p class="big">' + money(totalIncome() - totalSpent() - committed) + '</p><p class="muted">Income minus spending minus unpaid bills</p></article></section>' +
    '<section class="panel">' + html + '</section>';
}

export function goalsView() {
  const rows = goalRows();
  const html = rows.map((g) =>
    '<article class="goal-card"><h3>' + g.name + '</h3>' +
    '<p class="big">' + money(g.saved) + ' <span class="muted">of ' + money(g.target) + '</span></p>' +
    '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(g.pct, 100) + '%"></div></div>' +
    '<p class="muted">' + g.pct.toFixed(0) + '% saved · ' + money(g.remaining) + ' to go · ' + money(g.monthly) + '/month · about ' + g.monthsLeft + ' months left</p>' +
    '<form class="goal-form" data-goal-form="' + g.id + '"><label>Add contribution ($) ' +
    '<input type="number" name="amount" min="1" step="1" value="50"></label>' +
    '<button type="submit" class="btn-small">Add</button></form></article>').join('');
  return '<section class="hero"><h1>Savings goals</h1>' +
    '<p class="lede">What the household is saving towards. Add a contribution and the progress bar moves straight away.</p></section>' +
    '<section class="goal-grid">' + html + '</section>';
}

export function insightsView() {
  const rows = categoryRows();
  const weeks = spendingByWeek();
  const top = topExpenses(5);
  const notes = insights();
  const topHtml = top.map((t, i) =>
    '<li><span class="tx-main"><strong>' + (i + 1) + '. ' + t.description + '</strong><small>' + categoryName(t.category) + ' · ' + prettyDate(t.date) + '</small></span>' +
    '<span class="tx-amount">-' + money(t.amount) + '</span></li>').join('');
  const notesHtml = notes.map((n) => '<li>' + n + '</li>').join('');
  return '<section class="hero"><h1>Insights</h1>' +
    '<p class="lede">Patterns in the Millers’ November spending, all worked out from the transaction list itself.</p></section>' +
    '<div class="two-col"><section class="panel"><h2>Spending by week</h2>' + weeklyBarChart(weeks, money) + '</section>' +
    '<section class="panel"><h2>Share by category</h2>' + categoryShareChart(rows, money) + '</section></div>' +
    '<div class="two-col"><section class="panel"><h2>Top 5 expenses</h2><ul class="tx-list">' + topHtml + '</ul></section>' +
    '<section class="panel"><h2>At a glance</h2>' +
    '<p class="big">' + money(averagePerDay()) + ' <span class="muted">average per day</span></p>' +
    '<p class="muted">Based on ' + money(totalSpent()) + ' spent over the ' + daysCovered() + ' days covered by the transaction list (1–' + daysCovered() + ' Nov).</p>' +
    '<h3>What the numbers say</h3><ul class="notes">' + notesHtml + '</ul></section></div>';
}
