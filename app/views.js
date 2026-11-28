// HomeLedger views — one render function per page, all reading from state.
// Every figure comes from data.js rows; nothing is typed twice.

import { CATEGORIES, MONTHS, money, money0, totalIncome, totalSpent, totalSaved, spentByCategory, totalBudget } from './data.js';
import { donutChart, monthBars, goalRing, hbar } from './charts.js';

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function catDot(cat) {
  const c = CATEGORIES[cat] || { color: '#9a8b7a' };
  return `<span class="dot" style="background:${c.color}"></span>`;
}

function shortDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function txRow(t) {
  return `<tr><td>${shortDate(t.date)}</td><td>${esc(t.desc)}</td><td>${catDot(t.category)}${esc(t.category)}</td><td class="num">${t.category === 'Savings' ? '+' : '−'}${money(t.amount)}</td><td><button class="mini-btn" data-action="delete-transaction" data-id="${t.id}" aria-label="Delete ${esc(t.desc)}">Delete</button></td></tr>`;
}

function insightList(state) {
  const byCat = spentByCategory(state.transactions);
  const budgets = state.budgets;
  const spent = totalSpent(state.transactions);
  const income = totalIncome();
  const saved = totalSaved(state.transactions);
  const items = [];
  const diningPct = Math.round((byCat.Dining / budgets.Dining) * 100);
  items.push(`<li><strong>Dining is at ${diningPct}% of its budget</strong> with 4 days left in the month — one more dinner out and it tips over.</li>`);
  const grocLeft = budgets.Groceries - byCat.Groceries;
  items.push(`<li><strong>Groceries are ${money(grocLeft)} under budget.</strong> The pantry stock-up on Nov 20 did the heavy lifting.</li>`);
  const rate = Math.round(((income - spent) / income) * 100);
  items.push(`<li><strong>Savings rate is ${rate}%.</strong> $${money0(saved)} already moved to goals, and $${money0(income - spent - saved)} is still unspent.</li>`);
  const biggest = [...state.transactions].filter((t) => t.category !== 'Savings').sort((a, b) => b.amount - a.amount)[0];
  items.push(`<li><strong>Biggest single cost: ${esc(biggest.desc)} at ${money(biggest.amount)}.</strong> Housing is ${Math.round((byCat.Housing / spent) * 100)}% of all spending.</li>`);
  return `<ul class="insights">${items.join('')}</ul>`;
}

export function renderDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const saved = totalSaved(state.transactions);
  const left = income - spent - saved;
  const byCat = spentByCategory(state.transactions);
  const slices = Object.entries(byCat)
    .map(([label, value]) => ({ label, value, color: (CATEGORIES[label] || {}).color || '#9a8b7a' }))
    .sort((a, b) => b.value - a.value);
  const legend = slices.map((s) => {
    const pct = Math.round((s.value / spent) * 100);
    return `<li><span class="leg"><span class="dot" style="background:${s.color}"></span>${esc(s.label)}</span><span class="leg-num">${money(s.value)} · ${pct}%</span></li>`;
  }).join('');
  const watch = Object.entries(state.budgets)
    .map(([cat, budget]) => ({ cat, budget, spent: byCat[cat] || 0 }))
    .sort((a, b) => (b.spent / b.budget) - (a.spent / a.budget))
    .slice(0, 4)
    .map((b) => {
      const pct = Math.round((b.spent / b.budget) * 100);
      const cls = pct > 100 ? 'over' : pct >= 90 ? 'watch' : 'ok';
      return `<li><div class="budget-line"><span>${esc(b.cat)}</span><span class="${cls}">${pct}% · ${money(b.spent)} of ${money0(b.budget)}</span></div>${hbar(b.spent / b.budget, (CATEGORIES[b.cat] || {}).color || '#1e5b3c', 220, 8)}</li>`;
    }).join('');
  const unpaid = state.bills.filter((b) => !b.paid);
  const billsHtml = unpaid.map((b) => `<li><span>${esc(b.name)} <em>due ${esc(b.due)}</em></span><strong>${money(b.amount)}</strong></li>`).join('');
  const recent = [...state.transactions].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 6).map(txRow).join('');
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · The Rivera Household</p>
      <h1>Money left this month</h1>
      <p class="big-money">${money(left)}</p>
      <p class="hero-sub">of ${money(income)} income, after ${money(spent)} spent and ${money(saved)} moved to savings.</p>
    </div>
    <div class="hero-cards">
      <div class="stat"><span>Income</span><strong>${money(income)}</strong><em>2 salaries, freelance &amp; interest</em></div>
      <div class="stat"><span>Spent</span><strong>${money(spent)}</strong><em>${state.transactions.filter((t) => t.category !== 'Savings').length} expenses</em></div>
      <div class="stat"><span>Saved</span><strong>${money(saved)}</strong><em>3 goals growing</em></div>
    </div>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${donutChart(slices)}<ul class="legend">${legend}</ul></div>
    </article>
    <article class="card">
      <h2>Six months at a glance</h2>
      ${monthBars(MONTHS)}
      <p class="note">November is the lightest spending month since June — ${money(totalBudget(state.budgets) - spent)} under the combined budget.</p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Budgets to watch</h2>
      <ul class="budget-list">${watch}</ul>
      <p><a class="link" href="#/budgets">See all budgets →</a></p>
    </article>
    <article class="card">
      <h2>Coming up</h2>
      <ul class="bill-list">${billsHtml}</ul>
      <p class="note">${money(unpaid.reduce((s, b) => s + b.amount, 0))} still to pay before November ends.</p>
      <p><a class="link" href="#/bills">All bills →</a></p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Latest spending</h2>
      <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>${recent}</tbody></table>
      <p><a class="link" href="#/transactions">All ${state.transactions.length} transactions →</a></p>
    </article>
    <article class="card">
      <h2>What the numbers say</h2>
      ${insightList(state)}
    </article>
  </section>`;
}

export function renderTransactions(state) {
  const cats = ['All', ...Object.keys(CATEGORIES)];
  const q = (state.filter.query || '').toLowerCase();
  let rows = [...state.transactions].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
  if (state.filter.category !== 'All') rows = rows.filter((t) => t.category === state.filter.category);
  if (q) rows = rows.filter((t) => t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  const options = cats.map((c) => `<option ${state.filter.category === c ? 'selected' : ''}>${c}</option>`).join('');
  const catOptions = Object.keys(CATEGORIES).map((c) => `<option>${c}</option>`).join('');
  return `
  <section class="page-head">
    <div><p class="eyebrow">November 2026</p><h1>Transactions</h1>
    <p class="lede">Every dollar in and out, ${rows.length} shown of ${state.transactions.length}. Add one below and every total on the site updates.</p></div>
  </section>
  <section class="card">
    <form class="add-form" data-form="add-transaction">
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>What was it? <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
      <label>Category <select name="category">${catOptions}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
  </section>
  <section class="card">
    <div class="filters">
      <label>Category <select data-filter="category">${options}</select></label>
      <label>Search <input type="search" data-filter="query" placeholder="Search descriptions…" value="${esc(state.filter.query || '')}"></label>
    </div>
    <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${rows.map(txRow).join('') || '<tr><td colspan="5">Nothing matches — try another search.</td></tr>'}</tbody></table>
  </section>`;
}

export function renderBudgets(state) {
  const byCat = spentByCategory(state.transactions);
  const cards = Object.entries(state.budgets).map(([cat, budget]) => {
    const spent = byCat[cat] || 0;
    const pct = Math.round((spent / budget) * 100);
    const left = budget - spent;
    const status = pct > 100 ? 'Over budget' : pct === 100 ? 'At the limit' : pct >= 90 ? 'Almost there' : 'On track';
    const cls = pct > 100 ? 'over' : pct >= 90 ? 'watch' : 'ok';
    return `<article class="budget-card">
      <header><h3>${catDot(cat)}${esc(cat)}</h3><span class="status ${cls}">${status}</span></header>
      <p class="budget-nums"><strong>${money(spent)}</strong> of ${money(budget)} · ${pct}%</p>
      ${hbar(spent / budget, (CATEGORIES[cat] || {}).color || '#1e5b3c', 260, 10)}
      <p class="note">${left >= 0 ? `${money(left)} left for the month` : `${money(-left)} over — trim next week`}</p>
      <form class="budget-edit" data-form="save-budget" data-cat="${esc(cat)}">
        <label>Monthly budget ($) <input type="number" name="budget" min="0" step="5" value="${budget}" required></label>
        <button class="btn small" type="submit">Save</button>
      </form>
    </article>`;
  }).join('');
  const totalB = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const totalS = totalSpent(state.transactions);
  return `
  <section class="page-head">
    <div><p class="eyebrow">November 2026</p><h1>Budgets</h1>
    <p class="lede">${money(totalS)} spent of a ${money(totalB)} plan — ${Math.round((totalS / totalB) * 100)}% used, with 4 days to go. Change any budget and the dashboard follows.</p></div>
  </section>
  <section class="budget-grid">${cards}</section>`;
}

export function renderGoals(state) {
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    return `<article class="goal-card">
      ${goalRing(g.saved / g.target, 96, g.color)}
      <div><h3>${esc(g.name)}</h3><p class="note">${esc(g.note)}</p>
      <p class="budget-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}%</p>
      <p class="note">${money(left)} to go.</p>
      <form class="goal-add" data-form="add-to-goal" data-id="${g.id}">
        <label>Add ($) <input type="number" name="amount" min="1" step="5" value="50" required></label>
        <button class="btn small" type="submit">Add to goal</button>
      </form></div>
    </article>`;
  }).join('');
  return `
  <section class="page-head">
    <div><p class="eyebrow">Saving for what matters</p><h1>Goals</h1>
    <p class="lede">Three things the Riveras are building toward. Every dollar added here comes out of the month's leftover money.</p></div>
  </section>
  <section class="goal-grid">${cards}</section>
  <section class="card">
    <h2>Start a new goal</h2>
    <form class="add-form" data-form="add-goal">
      <label>Goal name <input type="text" name="name" placeholder="e.g. Christmas gifts" maxlength="60" required></label>
      <label>Target ($) <input type="number" name="target" min="10" step="10" placeholder="500" required></label>
      <label>Why it matters <input type="text" name="note" placeholder="e.g. For December, no credit card" maxlength="90"></label>
      <button class="btn" type="submit">Create goal</button>
    </form>
  </section>`;
}

export function renderBills(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const row = (b) => `<li class="${b.paid ? 'paid' : ''}"><span><strong>${esc(b.name)}</strong> <em>due ${esc(b.due)}</em></span><span class="bill-right"><strong>${money(b.amount)}</strong><button class="mini-btn" data-action="toggle-bill" data-id="${b.id}">${b.paid ? 'Paid ✓' : 'Mark paid'}</button></span></li>`;
  return `
  <section class="page-head">
    <div><p class="eyebrow">Never miss one</p><h1>Bills</h1>
    <p class="lede">${money(unpaid.reduce((s, b) => s + b.amount, 0))} still to pay in November · ${money(paid.reduce((s, b) => s + b.amount, 0))} already paid.</p></div>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Still to pay</h2><ul class="bill-list big">${unpaid.map(row).join('') || '<li>All caught up — nothing left this month.</li>'}</ul></article>
    <article class="card"><h2>Paid</h2><ul class="bill-list big">${paid.map(row).join('')}</ul></article>
  </section>`;
}

export function renderReports(state) {
  const byCat = spentByCategory(state.transactions);
  const biggest = [...state.transactions].filter((t) => t.category !== 'Savings')
    .sort((a, b) => b.amount - a.amount).slice(0, 5);
  const catRows = Object.entries(state.budgets).map(([cat, budget]) => {
    const spent = byCat[cat] || 0;
    const diff = budget - spent;
    return `<tr><td>${catDot(cat)}${esc(cat)}</td><td class="num">${money(spent)}</td><td class="num">${money(budget)}</td><td class="num ${diff >= 0 ? 'ok' : 'over'}">${diff >= 0 ? '+' : '−'}${money(Math.abs(diff))}</td></tr>`;
  }).join('');
  const rate = Math.round(((totalIncome() - totalSpent(state.transactions)) / totalIncome()) * 100);
  return `
  <section class="page-head">
    <div><p class="eyebrow">Six months of Rivera money</p><h1>Reports</h1>
    <p class="lede">The trend is the story: spending is down for the third month in a row, and the savings rate is ${rate}%.</p></div>
  </section>
  <section class="card"><h2>Income vs spending</h2>${monthBars(MONTHS, 560, 240)}</section>
  <section class="grid-2">
    <article class="card"><h2>Biggest costs in November</h2>
      <ol class="ranked">${biggest.map((t) => `<li><span>${esc(t.desc)}</span><strong>${money(t.amount)}</strong></li>`).join('')}</ol>
    </article>
    <article class="card"><h2>Budget vs actual</h2>
      <table class="tx"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th class="num">Left</th></tr></thead><tbody>${catRows}</tbody></table>
    </article>
  </section>`;
}
