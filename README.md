# HomeLedger — The Alvarez Family Budget

A household budget site for a fictional family of four (Daniel, Maya, Leo and
Sofia Alvarez). It tracks November 2026 income, spending, budgets, savings
goals and monthly reports — all in plain static files with vanilla JavaScript.

## What it does

- **Dashboard** — month overview: income, spending, savings rate and money left,
  a spending-by-category donut chart, recent transactions and upcoming bills.
- **Transactions** — a full table of 30 real transactions. Add one through the
  form and the totals update at once; filter by category, search by text and
  sort by date or amount. Added transactions are saved in localStorage.
- **Budgets** — per-category monthly budget bars (spent vs planned) with
  over/under status; change any category's monthly budget and the bars update.
- **Goals** — savings goals (emergency fund, summer holiday, new family car)
  with progress bars; add money to a goal and the progress updates.
- **Reports** — November vs October per category, a six-month spending bar
  chart, and short written insights drawn from the figures.

## Run it locally

Serve the `app/` folder with any static server, for example:

```sh
cd app
python3 -m http.server 8080
```

Then open http://localhost:8080 — no build step, no network requests, no
external fonts or libraries.

## make.fun

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/e0426685-cloud/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/e0426685-cloud/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
