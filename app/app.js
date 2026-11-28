// HomeLedger app — state, hash router and every control on the site.
// Seeded from data.js; edits live in memory and in localStorage (guarded,
// so the site works the same with storage off). No network anywhere.

import { TRANSACTIONS, BUDGETS, GOALS, BILLS } from './data.js';
import { renderDashboard, renderTransactions, renderBudgets, renderGoals, renderBills, renderReports } from './views.js';

const ROUTES = {
  '/': { title: 'Dashboard', render: renderDashboard },
  '/transactions': { title: 'Transactions', render: renderTransactions },
  '/budgets': { title: 'Budgets', render: renderBudgets },
  '/goals': { title: 'Goals', render: renderGoals },
  '/bills': { title: 'Bills', render: renderBills },
  '/reports': { title: 'Reports', render: renderReports },
};

const NAV = [
  ['/', 'Dashboard'],
  ['/transactions', 'Transactions'],
  ['/budgets', 'Budgets'],
  ['/goals', 'Goals'],
  ['/bills', 'Bills'],
  ['/reports', 'Reports'],
];

function clone(v) {
  return JSON.parse(JSON.stringify(v));
}

function loadState() {
  const base = {
    transactions: clone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    goals: clone(GOALS),
    bills: clone(BILLS),
    filter: { category: 'All', query: '' },
  };
  try {
    const raw = localStorage.getItem('homeledger-v2');
    if (!raw) return base;
    const saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.transactions)) return { ...base, ...saved, filter: base.filter };
  } catch (e) { /* storage off or corrupt: seeded data stands */ }
  return base;
}

function saveState(state) {
  try {
    localStorage.setItem('homeledger-v2', JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      goals: state.goals,
      bills: state.bills,
    }));
  } catch (e) { /* private mode: keep working in memory */ }
}

const state = loadState();
const mount = document.getElementById('view');

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const page = ROUTES[hash] || ROUTES['/'];
  document.title = `HomeLedger — ${page.title}`;
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${hash}`);
    if (hash === '/' && a.getAttribute('href') === '#/') a.classList.add('active');
  });
  mount.innerHTML = page.render(state);
  const live = document.getElementById('toast');
  if (live) live.textContent = '';
  window.scrollTo(0, 0);
}

function toast(msg) {
  const live = document.getElementById('toast');
  if (live) live.textContent = msg;
}

function nextId(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
}

// Forms are re-rendered on every route, so one delegated submit handler
// on the mount owns every form: it prevents the navigation and runs the
// action for the form's data-form kind.
mount.addEventListener('submit', (ev) => {
  const form = ev.target.closest('form[data-form]');
  if (!form) return;
  ev.preventDefault();
  const kind = form.dataset.form;
  const data = new FormData(form);
  if (kind === 'add-transaction') {
    const amount = parseFloat(data.get('amount'));
    const desc = String(data.get('desc') || '').trim();
    if (!desc || !(amount > 0)) return;
    state.transactions.push({
      id: nextId('t'),
      date: data.get('date') || '2026-11-27',
      desc,
      category: data.get('category') || 'Misc',
      amount: Math.round(amount * 100) / 100,
    });
    saveState(state);
    toast(`Added “${desc}” — ${amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}.`);
    route();
  }
  if (kind === 'save-budget') {
    const cat = form.dataset.cat;
    const budget = parseFloat(data.get('budget'));
    if (cat && budget >= 0) {
      state.budgets[cat] = Math.round(budget);
      saveState(state);
      toast(`${cat} budget saved at $${Math.round(budget)} a month.`);
      route();
    }
  }
  if (kind === 'add-to-goal') {
    const goal = state.goals.find((g) => g.id === form.dataset.id);
    const amount = parseFloat(data.get('amount'));
    if (goal && amount > 0) {
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      saveState(state);
      toast(`Added $${amount} to ${goal.name} — now $${goal.saved.toLocaleString('en-US')} saved.`);
      route();
    }
  }
  if (kind === 'add-goal') {
    const name = String(data.get('name') || '').trim();
    const target = parseFloat(data.get('target'));
    if (!name || !(target > 0)) return;
    state.goals.push({
      id: nextId('g'),
      name,
      note: String(data.get('note') || 'A new thing to save for.').trim(),
      saved: 0,
      target: Math.round(target),
      color: ['#1e5b3c', '#c96f3b', '#4a6b8a', '#7b4b6e'][state.goals.length % 4],
    });
    saveState(state);
    toast(`Goal “${name}” created.`);
    route();
  }
});
mount.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'delete-transaction') {
    const tx = state.transactions.find((t) => t.id === btn.dataset.id);
    state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.id);
    saveState(state);
    if (tx) toast(`Deleted “${tx.desc}”.`);
    route();
  }
  if (action === 'toggle-bill') {
    const bill = state.bills.find((b) => b.id === btn.dataset.id);
    if (bill) {
      bill.paid = !bill.paid;
      saveState(state);
      toast(bill.paid ? `${bill.name} marked paid.` : `${bill.name} marked unpaid.`);
      route();
    }
  }
});

mount.addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-filter]');
  if (!el) return;
  state.filter[el.dataset.filter] = el.value;
  if (el.dataset.filter === 'query') {
    // Re-render the table only, keeping the caret where it is.
    const pos = el.selectionStart;
    route();
    const again = mount.querySelector('[data-filter="query"]');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  }
});

mount.addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-filter="category"]');
  if (el) { state.filter.category = el.value; route(); }
});

window.addEventListener('hashchange', route);
route();
