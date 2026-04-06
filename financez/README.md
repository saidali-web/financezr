# FinVault — Finance Dashboard

A clean and interactive finance dashboard built with **HTML, CSS, and vanilla JavaScript** as a frontend assignment for Zorvyn FinTech.

---

## 🚀 Getting Started

No build tools or installations required. Just open the file:

```
open index.html
```

Or serve with a local server for best results:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`

---

## 📁 Project Structure

```
finvault/
├── index.html          # Main HTML — layout, pages, modal
├── css/
│   └── style.css       # All styles — layout, components, responsive
├── js/
│   ├── data.js         # Mock transaction data & category colors
│   └── app.js          # All app logic — charts, state, interactions
└── README.md
```

---

## ✅ Features Implemented

### 1. Dashboard Overview
- Summary cards: Total Balance, Income, Expenses, Net Savings
- Balance trend line chart (Chart.js)
- Spending breakdown donut chart with legend

### 2. Transactions Section
- Full transaction list with date, description, category, type, amount
- Search by description or category
- Filter by type (income / expense) and category
- Sort by date (newest/oldest) and amount (highest/lowest)

### 3. Role-Based UI (Simulated)
- **Viewer** — read-only access, no add/delete buttons
- **Admin** — can add new transactions and delete existing ones
- Switch roles via the dropdown in the sidebar

### 4. Insights Section
- Top spending category with progress bar
- Savings rate with visual indicator
- Best month (highest net surplus)
- Single highest expense transaction
- Monthly income vs expenses bar chart
- Full category breakdown with percentage bars

### 5. State Management
- All state (transactions array, role, filters) managed in plain JS variables
- Charts destroyed and re-rendered on data change to avoid memory leaks
- Filter/search/sort computed on-the-fly from single source of truth

### 6. UI / UX
- Clean typographic hierarchy (Sora + DM Mono + DM Serif Display)
- Fully responsive — works on mobile, tablet, desktop
- Mobile: collapsible sidebar with hamburger menu
- Toast notifications for add/delete actions
- Empty state handled gracefully
- Smooth hover and transition effects

---

## 🛠 Technologies Used

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, transitions
- **Vanilla JavaScript** — no frameworks, no dependencies (except Chart.js)
- **Chart.js** (CDN) — line, donut, and bar charts
- **Google Fonts** (CDN) — Sora, DM Mono, DM Serif Display

---

## 🎨 Design Decisions

- **Color palette**: Deep forest green accent (`#1a5c3a`) against warm off-white background — communicates trust and financial clarity
- **Typography**: Sora for UI copy, DM Mono for all numbers (ensures digit alignment), DM Serif Display for the brand mark
- **Sidebar**: Dark-themed sidebar contrasts the light main content area — a common pattern in financial dashboards
- **Badges**: Color-coded by category using consistent hex values defined in `CATEGORY_COLORS`

---

## 📌 Assumptions Made

- Data is mock/static — no backend or localStorage persistence
- Period tabs (3M / 6M / 1Y) are visual-only — a real implementation would filter `transactions` by date range
- "Total Balance" card is a fixed demo value; in production it would be computed from an opening balance

---

## 👤 Role Behavior

| Feature            | Viewer | Admin |
|--------------------|--------|-------|
| View transactions  | ✅     | ✅    |
| Search & filter    | ✅     | ✅    |
| Add transaction    | ❌     | ✅    |
| Delete transaction | ❌     | ✅    |
| View insights      | ✅     | ✅    |

---

*Built for Zorvyn FinTech Frontend Developer Internship Assessment*
