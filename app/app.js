// HomeLedger app — hash router and every control handler.
// Rendering is a pure function of store state: change the state, call
// render(), and every page figure is recomputed from the same data.

import {
  addTransaction, deleteTransaction, setCategoryLimit,
  toggleBillPaid, addGoalContribution,
} from './store.js';
import {
  dashboardView, budgetView, transactionsView,
  billsView, goalsView, insightsView,
} from './views.js';

const routes = {
  '/': dashboardView,
  '/budget': budgetView,
  '/transactions': transactionsView,
  '/bills': billsView,
  '/goals': goalsView,
  '/insights': insightsView,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return routes[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  document.getElementById('page').innerHTML = routes[route]();
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + route);
  });
  window.scrollTo(0, 0);
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-tx-form') {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const description = String(data.get('description') || '').trim();
    if (!description || !(amount > 0)) return;
    addTransaction({
      description,
      category: String(data.get('category')),
      amount,
      date: String(data.get('date')),
      kind: String(data.get('kind')),
    });
    render();
  }
  if (form.hasAttribute('data-goal-form')) {
    event.preventDefault();
    const amount = Number(new FormData(form).get('amount'));
    addGoalContribution(form.getAttribute('data-goal-form'), amount);
    render();
  }
});

document.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete-tx]');
  if (del) {
    deleteTransaction(del.getAttribute('data-delete-tx'));
    render();
    return;
  }
  const toggle = event.target.closest('[data-toggle-bill]');
  if (toggle) {
    toggleBillPaid(toggle.getAttribute('data-toggle-bill'));
    render();
  }
});

document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.hasAttribute('data-limit-input')) {
    setCategoryLimit(el.getAttribute('data-limit-input'), Number(el.value));
    renderKeepingFocus(el.getAttribute('data-limit-input'), 'input');
  }
  if (el.hasAttribute('data-limit-slider')) {
    setCategoryLimit(el.getAttribute('data-limit-slider'), Number(el.value));
    render();
  }
});

// Re-render after typing a limit without losing the field being edited.
function renderKeepingFocus(categoryId, kind) {
  const active = document.activeElement;
  const value = active ? active.value : '';
  render();
  const selector = kind === 'input'
    ? '[data-limit-input="' + categoryId + '"]'
    : '[data-limit-slider="' + categoryId + '"]';
  const next = document.querySelector(selector);
  if (next) {
    next.focus();
    next.value = value;
    if (next.setSelectionRange) {
      try { next.setSelectionRange(value.length, value.length); } catch (e) { /* number inputs */ }
    }
  }
}

window.addEventListener('hashchange', render);
render();
