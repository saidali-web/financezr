// =============================================
//  FinVault — Main App Logic
//  js/app.js
// =============================================

/* ---- State ---- */
let currentRole = 'viewer';
let trendChartInst = null;
let donutChartInst = null;
let barChartInst   = null;

/* ---- Utility ---- */
function fmt(n) {
  return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function fmtDate(str) {
  const [y, m, d] = str.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(m,10)-1]} ${d}, ${y}`;
}

function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

/* ---- Compute Stats ---- */
function computeStats() {
  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const net     = income - expense;
  const rate    = income > 0 ? Math.round((net / income) * 100) : 0;
  return { income, expense, net, rate };
}

/* ---- Monthly Aggregation ---- */
function getMonthlyData() {
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const map = {};
  transactions.forEach(t => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    if (!map[key]) map[key] = { label: MONTHS[d.getMonth()], income: 0, expense: 0 };
    if (t.type === 'income')  map[key].income  += t.amount;
    else                      map[key].expense += t.amount;
  });
  const keys = Object.keys(map).sort();
  return {
    labels:  keys.map(k => map[k].label),
    income:  keys.map(k => map[k].income),
    expense: keys.map(k => map[k].expense),
  };
}

/* ---- Category Spending ---- */
function getCatData() {
  const bycat = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    bycat[t.cat] = (bycat[t.cat] || 0) + t.amount;
  });
  return Object.entries(bycat).sort((a, b) => b[1] - a[1]);
}

/* ---- Summary Cards ---- */
function updateSummaryCards() {
  const { income, expense, net, rate } = computeStats();
  document.getElementById('cardIncome').textContent   = fmt(income);
  document.getElementById('cardExpenses').textContent = fmt(expense);
  document.getElementById('cardSavings').textContent  = fmt(net);

  const deltaSav = document.getElementById('deltaSavings');
  deltaSav.textContent  = rate + '% savings rate';
  deltaSav.className    = 'scard-delta ' + (rate >= 0 ? 'up' : 'down');
}

/* ---- Trend Chart ---- */
function renderTrendChart() {
  const { labels, income, expense } = getMonthlyData();
  const balance = income.map((v, i) => v - expense[i]);

  const ctx = document.getElementById('trendChart').getContext('2d');
  if (trendChartInst) trendChartInst.destroy();

  trendChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Balance',
          data: balance,
          borderColor: '#1a5c3a',
          backgroundColor: 'rgba(26,92,58,.08)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#1a5c3a',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
        {
          label: 'Income',
          data: income,
          borderColor: '#4ade80',
          backgroundColor: 'transparent',
          tension: 0.4,
          pointRadius: 3,
          borderDash: [5, 4],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: {
            callback: v => fmt(v),
            font: { family: "'DM Mono', monospace", size: 11 },
            color: '#78766e',
          },
          grid: { color: 'rgba(0,0,0,.05)' },
        },
        x: {
          ticks: { font: { family: "'Sora', sans-serif", size: 11 }, color: '#78766e' },
          grid: { display: false },
        },
      },
    },
  });
}

/* ---- Donut Chart ---- */
function renderDonutChart() {
  const catData = getCatData().slice(0, 6);
  const labels  = catData.map(x => x[0]);
  const data    = catData.map(x => x[1]);
  const colors  = labels.map(l => CATEGORY_COLORS[l] || '#888');

  const ctx = document.getElementById('donutChart').getContext('2d');
  if (donutChartInst) donutChartInst.destroy();

  donutChartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{ data, backgroundColor: colors, borderWidth: 3, borderColor: '#fff' }],
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      cutout: '65%',
    },
  });

  const total = data.reduce((s, v) => s + v, 0);
  document.getElementById('donutLegend').innerHTML = catData.map(([cat, val]) => `
    <div class="donut-row">
      <div class="donut-dot" style="background:${CATEGORY_COLORS[cat] || '#888'}"></div>
      <div class="donut-name">${cat}</div>
      <div class="donut-val">${fmt(val)}</div>
    </div>
  `).join('');
}

/* ---- Bar Chart (Insights) ---- */
function renderBarChart() {
  const { labels, income, expense } = getMonthlyData();
  const ctx = document.getElementById('barChart').getContext('2d');
  if (barChartInst) barChartInst.destroy();

  barChartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Income',
          data: income,
          backgroundColor: 'rgba(74,222,128,.75)',
          borderRadius: 5,
        },
        {
          label: 'Expenses',
          data: expense,
          backgroundColor: 'rgba(248,113,113,.75)',
          borderRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: {
            callback: v => fmt(v),
            font: { family: "'DM Mono', monospace", size: 11 },
            color: '#78766e',
          },
          grid: { color: 'rgba(0,0,0,.05)' },
        },
        x: {
          ticks: { font: { family: "'Sora', sans-serif", size: 11 }, color: '#78766e' },
          grid: { display: false },
        },
      },
    },
  });
}

/* ---- Category Breakdown (Insights) ---- */
function renderCatBreakdown() {
  const catData = getCatData();
  const total   = catData.reduce((s, [, v]) => s + v, 0);
  const wrap    = document.getElementById('catBreakdown');
  wrap.innerHTML = catData.map(([cat, val]) => {
    const pct = total > 0 ? Math.round((val / total) * 100) : 0;
    const color = CATEGORY_COLORS[cat] || '#888';
    return `
      <div class="cat-row">
        <div class="cat-row-top">
          <div class="cat-name-wrap">
            <div class="cat-dot-sm" style="background:${color}"></div>
            <span>${cat}</span>
          </div>
          <div style="display:flex;gap:12px;align-items:center">
            <span class="cat-pct">${pct}%</span>
            <span class="cat-amt">${fmt(val)}</span>
          </div>
        </div>
        <div class="cat-bar-track">
          <div class="cat-bar-fill" style="width:${pct}%;background:${color}"></div>
        </div>
      </div>
    `;
  }).join('');
}

/* ---- Insight Cards ---- */
function renderInsightCards() {
  const { income, expense, net, rate } = computeStats();
  const catData   = getCatData();
  const topEntry  = catData[0] || ['None', 0];
  const totalExp  = catData.reduce((s, [, v]) => s + v, 0);
  const topPct    = totalExp > 0 ? Math.round((topEntry[1] / totalExp) * 100) : 0;

  document.getElementById('iTopCat').textContent     = topEntry[0];
  document.getElementById('iTopCatDesc').textContent = `${fmt(topEntry[1])} — ${topPct}% of all spending`;
  document.getElementById('iTopBar').style.width     = topPct + '%';

  document.getElementById('iSavRate').textContent    = rate + '%';
  document.getElementById('iSavDesc').textContent    = `${fmt(net)} saved of ${fmt(income)} earned`;
  document.getElementById('iSavBar').style.width     = Math.min(Math.max(rate, 0), 100) + '%';

  const { labels, income: mi, expense: me } = getMonthlyData();
  let bestNet = -Infinity, bestIdx = 0;
  mi.forEach((v, i) => { const n = v - me[i]; if (n > bestNet) { bestNet = n; bestIdx = i; } });
  document.getElementById('iBestMonth').textContent = labels[bestIdx] || '—';
  document.getElementById('iBestDesc').textContent  = `Net ${fmt(bestNet)} — highest monthly surplus`;

  const topTx = [...transactions].filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  if (topTx) {
    document.getElementById('iHighExp').textContent    = fmt(topTx.amount);
    document.getElementById('iHighExpDesc').textContent = `${topTx.desc} · ${fmtDate(topTx.date)}`;
  }
}

/* ---- Transaction Table ---- */
function populateCatFilter() {
  const sel  = document.getElementById('catFilter');
  const used = [...new Set(transactions.map(t => t.cat))].sort();
  sel.innerHTML = '<option value="">All categories</option>';
  used.forEach(c => {
    const o = document.createElement('option');
    o.value = c; o.textContent = c;
    sel.appendChild(o);
  });
}

function renderTable() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const typeF  = document.getElementById('typeFilter').value;
  const catF   = document.getElementById('catFilter').value;
  const sortBy = document.getElementById('sortBy').value;
  const isAdmin = currentRole === 'admin';

  // Actions column visibility
  document.getElementById('actionsCol').style.display  = isAdmin ? '' : 'none';

  let data = transactions.filter(t => {
    const matchSearch = t.desc.toLowerCase().includes(search) || t.cat.toLowerCase().includes(search);
    const matchType   = !typeF || t.type === typeF;
    const matchCat    = !catF  || t.cat  === catF;
    return matchSearch && matchType && matchCat;
  });

  data.sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':   return new Date(b.date) - new Date(a.date);
      case 'date-asc':    return new Date(a.date) - new Date(b.date);
      case 'amount-desc': return b.amount - a.amount;
      case 'amount-asc':  return a.amount - b.amount;
      default:            return 0;
    }
  });

  const body  = document.getElementById('txBody');
  const empty = document.getElementById('emptyState');

  if (data.length === 0) {
    body.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  body.innerHTML = data.map(t => `
    <tr>
      <td class="tx-date">${t.date}</td>
      <td style="font-weight:500">${t.desc}</td>
      <td>
        <span class="badge" style="background:${CATEGORY_COLORS[t.cat] || '#eee'}22;color:${CATEGORY_COLORS[t.cat] || '#555'}">
          ${t.cat}
        </span>
      </td>
      <td><span class="badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}">${t.type}</span></td>
      <td class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '−'}${fmt(t.amount)}</td>
      ${isAdmin ? `<td style="text-align:center"><button class="btn-delete" onclick="deleteTransaction(${t.id})">Delete</button></td>` : ''}
    </tr>
  `).join('');
}

/* ---- Role Switch ---- */
function switchRole(role) {
  currentRole = role;
  const badge    = document.getElementById('roleBadge');
  const roleText = document.getElementById('roleText');
  const addBtn   = document.getElementById('addBtn');

  if (role === 'admin') {
    badge.style.color      = '#fbbf24';
    badge.style.background = 'rgba(251,191,36,.15)';
    roleText.textContent   = 'Admin — Full access';
    addBtn.style.display   = 'inline-flex';
  } else {
    badge.style.color      = '#4ade80';
    badge.style.background = 'rgba(74,222,128,.12)';
    roleText.textContent   = 'Viewer — Read only';
    addBtn.style.display   = 'none';
  }

  renderTable();
}

/* ---- Navigation ---- */
function navigate(page, el) {
  // Pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');

  // Nav items
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');

  // Topbar text
  const titles = { overview: 'Overview', transactions: 'Transactions', insights: 'Insights' };
  const subs   = { overview: 'Your financial summary · 2024', transactions: 'Manage and explore your transactions', insights: 'Patterns and observations from your data' };
  document.getElementById('pageTitle').textContent = titles[page];
  document.getElementById('pageSub').textContent   = subs[page];

  // Page-specific rendering
  if (page === 'transactions') {
    populateCatFilter();
    renderTable();
  }
  if (page === 'insights') {
    renderInsightCards();
    renderCatBreakdown();
    setTimeout(renderBarChart, 50);
  }

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
}

/* ---- Period Tabs ---- */
function setPeriod(p, btn) {
  document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // In a real app, filter data by period — here it's a visual toggle
}

/* ---- Mobile Sidebar ---- */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

/* ---- Modal ---- */
function openModal() {
  document.getElementById('fDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('fDesc').value = '';
  document.getElementById('fAmount').value = '';
  document.getElementById('modalBackdrop').classList.add('open');
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.getElementById('modal').classList.remove('open');
}

function addTransaction() {
  const desc   = document.getElementById('fDesc').value.trim();
  const amount = parseFloat(document.getElementById('fAmount').value);
  const type   = document.getElementById('fType').value;
  const cat    = document.getElementById('fCat').value;
  const date   = document.getElementById('fDate').value;

  if (!desc || !amount || isNaN(amount) || !date) {
    showToast('Please fill in all fields.');
    return;
  }

  transactions.unshift({ id: nextId++, date, desc, cat, type, amount });

  closeModal();
  updateSummaryCards();
  renderTable();
  populateCatFilter();
  renderTrendChart();
  renderDonutChart();
  showToast('Transaction added successfully!');
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  renderTable();
  updateSummaryCards();
  renderTrendChart();
  renderDonutChart();
  showToast('Transaction deleted.');
}

/* ---- Init ---- */
(function init() {
  updateSummaryCards();
  populateCatFilter();
  renderTable();
  setTimeout(() => {
    renderTrendChart();
    renderDonutChart();
  }, 80);
})();
