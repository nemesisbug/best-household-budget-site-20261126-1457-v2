# HomeLedger — The Rivera Household Budget

[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nemesisbug/best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nemesisbug/best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**HomeLedger** is the Rivera household's working budget for November 2026: income, spending, budgets, savings goals and bills — every figure computed from one real ledger of 41 transactions, all in the browser, fully offline.

This is the second entry (renewal) for the bounty, rebuilt from scratch: a fuller ledger, six working pages instead of a single view, and every control — add, delete, edit, mark paid — actually working.

## What it does

- **Dashboard** — money left this month ($816.76 of $5,570 income), a spending donut by category, six months of income vs spending, budgets to watch, bills coming up, latest spending and plain-English insights.
- **Transactions** — all 41 rows with category filter and search; add a transaction and every total, chart and budget on the site updates. Delete any row.
- **Budgets** — ten category budgets with progress bars and status; edit any monthly budget and the dashboard follows.
- **Goals** — three savings goals (emergency fund, Bali vacation, car down payment) with progress rings; add money to any goal or create a new one.
- **Bills** — seven November bills with due dates; mark them paid and the totals move.
- **Reports** — income vs spending over six months, the five biggest costs, and budget vs actual for every category.

## How it is built

- Static files under `app/` — no build step, no network, no framework. System fonts only.
- `app/data.js` holds the ledger; `app/charts.js` draws hand-rolled SVG charts; `app/views.js` renders the six pages; `app/app.js` owns state, the hash router and every control. Changes persist in `localStorage` (guarded — the site works the same with storage off).
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand it in locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT — see [LICENSE](LICENSE).
