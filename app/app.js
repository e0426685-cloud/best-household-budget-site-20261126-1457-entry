/* HomeLedger — app logic: routing, state, and all five views. */
(function () {
  "use strict";
  var D = window.HL_DATA;
  var CH = window.HL_CHARTS;
  var view = document.getElementById("view");

  var LS_TX = "homeledger.tx.v1";
  var LS_BUDGET = "homeledger.budgets.v1";
  var LS_GOALS = "homeledger.goals.v1";

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage full/blocked */ }
  }

  var state = {
    transactions: load(LS_TX, null) || D.transactions.slice(),
    budgets: load(LS_BUDGET, null) || {},
    goals: load(LS_GOALS, null) || D.goals.map(function (g) { return { id: g.id, saved: g.saved }; })
  };
  D.categories.forEach(function (c) {
    if (state.budgets[c.id] == null) state.budgets[c.id] = c.budget;
  });

  function money(n) {
    return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function catById(id) {
    for (var i = 0; i < D.categories.length; i++) if (D.categories[i].id === id) return D.categories[i];
    return { id: id, label: id, color: "#888" };
  }
  function spentByCat() {
    var out = {};
    D.categories.forEach(function (c) { out[c.id] = 0; });
    state.transactions.forEach(function (t) {
      if (out[t.category] == null) out[t.category] = 0;
      out[t.category] += t.amount;
    });
    return out;
  }
  function totals() {
    var income = D.income.reduce(function (a, i) { return a + i.amount; }, 0);
    var spent = spentByCat();
    var spendTotal = 0, saveTotal = 0;
    Object.keys(spent).forEach(function (k) {
      if (k === "savings") saveTotal += spent[k]; else spendTotal += spent[k];
    });
    var remaining = income - spendTotal - saveTotal;
    return { income: income, spend: spendTotal, saved: saveTotal, remaining: remaining,
      rate: income > 0 ? Math.round((saveTotal / income) * 100) : 0 };
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function fmtDate(d) {
    var parts = d.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[Number(parts[1]) - 1] + " " + Number(parts[2]);
  }

  /* ---------- shared bits ---------- */
  function statCard(label, value, sub) {
    return '<div class="stat-card"><div class="stat-label">' + esc(label) + '</div>' +
      '<div class="stat-value">' + esc(value) + '</div><div class="stat-sub">' + esc(sub) + '</div></div>';
  }
  function sectionHead(title, sub) {
    return '<div class="page-head"><h1>' + esc(title) + '</h1><p>' + esc(sub) + '</p></div>';
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    var t = totals(), spent = spentByCat();
    var slices = D.categories.filter(function (c) { return c.id !== "savings"; })
      .map(function (c) { return { label: c.label, value: spent[c.id] || 0, color: c.color }; });
    var recent = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 6);
    var legend = slices.map(function (s) {
      return '<li><span class="dot" style="background:' + s.color + '"></span>' + esc(s.label) +
        ' <strong>' + money(s.value) + '</strong></li>';
    }).join("");
    var rows = recent.map(function (tx) {
      return '<li class="tx-row"><span class="tx-date">' + fmtDate(tx.date) + '</span>' +
        '<span class="tx-desc">' + esc(tx.desc) + '</span>' +
        '<span class="tx-cat" style="background:' + catById(tx.category).color + '">' + esc(catById(tx.category).label) + '</span>' +
        '<span class="tx-amount">−' + money(tx.amount) + '</span></li>';
    }).join("");
    var bills = D.bills.map(function (b) {
      return '<li class="bill-row"><span>' + esc(b.name) + '</span><span>' + money(b.amount) + '</span>' +
        '<span class="bill-due ' + b.status + '">' + (b.status === "paid" ? "Paid" : "Due " + esc(b.due)) + '</span></li>';
    }).join("");

    view.innerHTML =
      sectionHead("November overview", "The Alvarez family — income, spending and savings for November 2026.") +
      '<div class="stat-grid">' +
        statCard("Total income", money(t.income), "Salary, freelance & interest") +
        statCard("Total spending", money(t.spend), "Everything except savings") +
        statCard("Savings rate", t.rate + "%", money(t.saved) + " set aside") +
        statCard("Left to spend", money(t.remaining), "Of this month's income") +
      '</div>' +
      '<div class="two-col">' +
        '<section class="card"><h2>Spending by category</h2>' + CH.donut(slices) +
          '<ul class="legend">' + legend + '</ul></section>' +
        '<section class="card"><h2>Recent transactions</h2><ul class="tx-list">' + rows + '</ul>' +
          '<p><a class="btn" href="#/transactions">See all transactions →</a></p></section>' +
      '</div>' +
      '<section class="card"><h2>Upcoming bills</h2><ul class="bill-list">' + bills + '</ul></section>';
  }

  /* ---------- Transactions ---------- */
  var txFilter = { cat: "all", q: "", sort: "date-desc" };
  function renderTransactions() {
    var opts = D.categories.map(function (c) {
      return '<option value="' + c.id + '"' + (txFilter.cat === c.id ? " selected" : "") + '>' + esc(c.label) + '</option>';
    }).join("");
    var rows = state.transactions.filter(function (tx) {
      if (txFilter.cat !== "all" && tx.category !== txFilter.cat) return false;
      if (txFilter.q && (tx.desc + " " + catById(tx.category).label).toLowerCase().indexOf(txFilter.q.toLowerCase()) < 0) return false;
      return true;
    });
    rows.sort(function (a, b) {
      if (txFilter.sort === "date-asc") return a.date.localeCompare(b.date);
      if (txFilter.sort === "amount-desc") return b.amount - a.amount;
      if (txFilter.sort === "amount-asc") return a.amount - b.amount;
      return b.date.localeCompare(a.date);
    });
    var body = rows.map(function (tx) {
      return '<tr><td>' + fmtDate(tx.date) + '</td><td>' + esc(tx.desc) + '</td>' +
        '<td><span class="tx-cat" style="background:' + catById(tx.category).color + '">' + esc(catById(tx.category).label) + '</span></td>' +
        '<td class="num">−' + money(tx.amount) + '</td></tr>';
    }).join("") || '<tr><td colspan="4">No transactions match. Try clearing the search.</td></tr>';
    var totalShown = rows.reduce(function (a, t) { return a + t.amount; }, 0);

    view.innerHTML =
      sectionHead("Transactions", "Every dollar out the door in November — " + state.transactions.length + " transactions so far.") +
      '<div class="two-col">' +
      '<section class="card"><h2>Add a transaction</h2>' +
        '<form id="add-tx" class="form-grid">' +
          '<label>Date <input type="date" name="date" value="2026-11-26" required></label>' +
          '<label>Description <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>' +
          '<label>Category <select name="category">' + opts + '</select></label>' +
          '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
          '<button class="btn primary" type="submit">Add transaction</button>' +
        '</form><p class="hint" id="add-msg">Added transactions are saved in this browser and update the totals at once.</p></section>' +
      '<section class="card"><h2>Find &amp; sort</h2>' +
        '<div class="form-grid">' +
          '<label>Category <select id="f-cat"><option value="all">All categories</option>' + opts + '</select></label>' +
          '<label>Search <input type="search" id="f-q" placeholder="Search description…" value="' + esc(txFilter.q) + '"></label>' +
          '<label>Sort <select id="f-sort">' +
            '<option value="date-desc"' + (txFilter.sort === "date-desc" ? " selected" : "") + '>Newest first</option>' +
            '<option value="date-asc"' + (txFilter.sort === "date-asc" ? " selected" : "") + '>Oldest first</option>' +
            '<option value="amount-desc"' + (txFilter.sort === "amount-desc" ? " selected" : "") + '>Largest amount</option>' +
            '<option value="amount-asc"' + (txFilter.sort === "amount-asc" ? " selected" : "") + '>Smallest amount</option>' +
          '</select></label>' +
        '</div>' +
        '<p class="hint">Showing <strong>' + rows.length + '</strong> transactions totalling <strong>' + money(totalShown) + '</strong>.</p></section>' +
      '</div>' +
      '<section class="card"><h2>All transactions</h2><div class="table-wrap"><table>' +
        '<thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>' +
        '<tbody>' + body + '</tbody></table></div></section>';

    document.getElementById("add-tx").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target;
      var tx = {
        id: Date.now(),
        date: f.date.value || "2026-11-26",
        desc: f.desc.value.trim(),
        category: f.category.value,
        amount: Math.round(Number(f.amount.value) * 100) / 100
      };
      if (!tx.desc || !(tx.amount > 0)) return;
      state.transactions.push(tx);
      save(LS_TX, state.transactions);
      document.getElementById("add-msg").textContent =
        "Added “" + tx.desc + "” — " + money(tx.amount) + ". Totals updated.";
      renderTransactions();
    });
    document.getElementById("f-cat").addEventListener("change", function (e) { txFilter.cat = e.target.value; renderTransactions(); });
    document.getElementById("f-q").addEventListener("input", function (e) { txFilter.q = e.target.value; renderTransactions(); });
    document.getElementById("f-sort").addEventListener("change", function (e) { txFilter.sort = e.target.value; renderTransactions(); });
  }

  /* ---------- Budgets ---------- */
  function renderBudgets() {
    var spent = spentByCat();
    var totalBudget = 0, totalSpent = 0;
    var cards = D.categories.map(function (c) {
      var plan = state.budgets[c.id], sp = spent[c.id] || 0;
      totalBudget += plan; totalSpent += sp;
      var pct = plan > 0 ? Math.min(100, Math.round((sp / plan) * 100)) : 0;
      var left = plan - sp;
      var status = sp > plan ? '<span class="over">Over by ' + money(-left) + '</span>'
        : '<span class="under">' + money(left) + ' left</span>';
      return '<div class="budget-card"><div class="budget-top"><h3>' + esc(c.label) + '</h3>' + status + '</div>' +
        '<div class="bar"><span style="width:' + pct + '%;background:' + (sp > plan ? "#b3372f" : c.color) + '"></span></div>' +
        '<p class="budget-nums">' + money(sp) + ' of ' + money(plan) + ' · ' + pct + '%</p>' +
        '<form class="budget-form" data-cat="' + c.id + '">' +
          '<label>Monthly budget ($) <input type="number" name="budget" min="0" step="1" value="' + plan + '" required></label>' +
          '<button class="btn" type="submit">Update</button></form></div>';
    }).join("");
    view.innerHTML =
      sectionHead("Budgets", "Planned vs spent for November. Change any monthly budget and the bars update.") +
      '<div class="stat-grid">' +
        statCard("Total budgeted", money(totalBudget), "All categories, November") +
        statCard("Total spent", money(totalSpent), Math.round((totalSpent / totalBudget) * 100) + "% of the plan") +
        statCard("Remaining", money(totalBudget - totalSpent), "Across all categories") +
      '</div>' +
      '<div class="budget-grid">' + cards + '</div>';
    view.querySelectorAll(".budget-form").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var v = Number(f.budget.value);
        if (!(v >= 0)) return;
        state.budgets[f.dataset.cat] = v;
        save(LS_BUDGET, state.budgets);
        renderBudgets();
      });
    });
  }

  /* ---------- Goals ---------- */
  function renderGoals() {
    var cards = D.goals.map(function (g) {
      var saved = state.goals.find(function (x) { return x.id === g.id; });
      var cur = saved ? saved.saved : g.saved;
      var pct = Math.min(100, Math.round((cur / g.target) * 100));
      return '<div class="card goal-card"><h2>' + esc(g.name) + '</h2>' +
        '<p class="goal-note">' + esc(g.note) + '</p>' +
        '<div class="bar big"><span style="width:' + pct + '%;background:#2e7d5b"></span></div>' +
        '<p class="goal-nums"><strong>' + money(cur) + '</strong> of ' + money(g.target) + ' · ' + pct + '%</p>' +
        '<p class="hint">' + money(g.target - cur) + ' still to go.</p>' +
        '<form class="goal-form" data-goal="' + g.id + '">' +
          '<label>Add money ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>' +
          '<button class="btn primary" type="submit">Add to goal</button></form></div>';
    }).join("");
    var totalSaved = state.goals.reduce(function (a, g) { return a + g.saved; }, 0);
    var totalTarget = D.goals.reduce(function (a, g) { return a + g.target; }, 0);
    view.innerHTML =
      sectionHead("Savings goals", "What the Alvarez family is saving for — " + money(totalSaved) + " of " + money(totalTarget) + " saved so far.") +
      '<div class="goal-grid">' + cards + '</div>';
    view.querySelectorAll(".goal-form").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var v = Number(f.amount.value);
        if (!(v > 0)) return;
        var g = state.goals.find(function (x) { return x.id === f.dataset.goal; });
        if (g) g.saved = Math.round((g.saved + v) * 100) / 100;
        save(LS_GOALS, state.goals);
        renderGoals();
      });
    });
  }

  /* ---------- Reports ---------- */
  function renderReports() {
    var spent = spentByCat();
    var rows = D.categories.map(function (c) {
      var now = spent[c.id] || 0, prev = D.lastMonth[c.id] || 0;
      var diff = now - prev, pct = prev > 0 ? Math.round((diff / prev) * 100) : 0;
      var cls = diff > 0 ? "up" : "down";
      var arrow = diff > 0 ? "▲" : (diff < 0 ? "▼" : "—");
      return '<tr><td>' + esc(c.label) + '</td><td class="num">' + money(prev) + '</td>' +
        '<td class="num">' + money(now) + '</td>' +
        '<td class="num ' + cls + '">' + arrow + ' ' + money(Math.abs(diff)) + ' (' + (pct >= 0 ? "+" : "") + pct + '%)</td></tr>';
    }).join("");
    var hist = D.history.map(function (h) {
      return { label: h.month, value: h.month === "Nov" ? totals().spend + totals().saved : h.spending, color: h.month === "Nov" ? "#2e7d5b" : "#8aa89b" };
    });
    var biggest = D.categories.map(function (c) {
      return { label: c.label, diff: (spent[c.id] || 0) - (D.lastMonth[c.id] || 0) };
    }).sort(function (a, b) { return b.diff - a.diff; })[0];
    var t = totals();
    view.innerHTML =
      sectionHead("Reports & insights", "November vs October, and the last six months at a glance.") +
      '<div class="two-col">' +
        '<section class="card"><h2>This month vs last month</h2><div class="table-wrap"><table>' +
          '<thead><tr><th>Category</th><th class="num">October</th><th class="num">November</th><th class="num">Change</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table></div></section>' +
        '<section class="card"><h2>Spending, last 6 months</h2>' + CH.bars(hist) +
          '<p class="hint">November counts spending plus savings transfers, like the months before it.</p></section>' +
      '</div>' +
      '<section class="card"><h2>What the numbers say</h2><ul class="insights">' +
        '<li><strong>' + esc(biggest.label) + ' grew the most.</strong> It is up ' + money(biggest.diff) + ' on October — ' +
          (biggest.label === "Groceries" ? "seven weekly shops instead of six, plus a big pantry stock-up in the first week." : "worth a second look before December.") + '</li>' +
        '<li><strong>Groceries are the biggest spend after rent.</strong> The weekly shops came to ' + money(spent.groceries) + ', over the ' + money(state.budgets.groceries) + ' budget — the one category to watch in December.</li>' +
        '<li><strong>Savings rate is ' + t.rate + '%.</strong> ' + money(t.saved) + ' went to the goals this month, on track for the emergency fund to be full by spring.</li>' +
      '</ul></section>';
  }

  /* ---------- Router ---------- */
  var routes = {
    dashboard: renderDashboard,
    transactions: renderTransactions,
    budgets: renderBudgets,
    goals: renderGoals,
    reports: renderReports
  };
  function route() {
    var name = (location.hash || "#/dashboard").slice(2).split("/")[0];
    if (!routes[name]) name = "dashboard";
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.dataset.nav === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    routes[name]();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
