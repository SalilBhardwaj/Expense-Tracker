# ExpenseTrack — Mini Expense Tracker

> Exercise 2 — Studio Graphene Full Stack Developer Assessment

A clean, responsive expense tracker frontend built with **React + Vite**, styled with **Tailwind CSS**, and visualised with **Chart.js**. Connects to a Node.js/Express backend via a REST API.

---

## Live Demo

> Add your deployed URL here after deploying to Vercel/Netlify.

---

## Tech Stack

| Tool | Why |
|---|---|
| React 18 (functional components + hooks) | Required by the brief |
| Vite | Fast dev server, instant HMR, lean build |
| Tailwind CSS (CDN) | Utility-first — no build step needed for styling |
| Chart.js (CDN) | Lightweight doughnut chart, zero dependencies |
| Fetch API | Native, no extra library needed |

---

## How to Run Locally

> Assumes **Node.js 18+** is installed.

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd expense-tracker

# 2. Install frontend dependencies
npm install

# 3. Copy env example and set your backend URL
cp .env.example .env
# Edit .env → VITE_API_URL=http://localhost:3001/api

# 4. Start the dev server
npm run dev
# → http://localhost:5173
```

> The backend must be running separately. The Vite dev server proxies `/api` to `localhost:3001`.

---

## API Documentation

All endpoints live under `/api/expenses`.

| Method | Path | Body | Response |
|---|---|---|---|
| `GET` | `/api/expenses` | — | `Expense[]` |
| `POST` | `/api/expenses` | `{ amount, category, date, note? }` | `Expense` |
| `PUT` | `/api/expenses/:id` | `{ amount, category, date, note? }` | `Expense` |
| `DELETE` | `/api/expenses/:id` | — | `204 No Content` |

**Expense shape:**
```json
{
  "id": 1,
  "amount": 500,
  "category": "Food",
  "date": "2025-08-01",
  "note": "Lunch at cafe"
}
```

---

## Project Structure

```
expense-tracker/
├── index.html                  # Vite entry — loads Tailwind & Chart.js via CDN
├── vite.config.js              # Vite config with API proxy
├── package.json
├── .env.example
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Root component
    ├── index.css               # Global styles (scrollbar, animations)
    │
    ├── services/
    │   └── expenseService.js   # All fetch() API calls — single source of truth
    │
    ├── hooks/
    │   ├── useExpenses.js      # Expense CRUD state + API integration
    │   └── useFilters.js       # Filter state + derived filtered list
    │
    ├── utils/
    │   └── formatters.js       # Currency, dates, summary computation, constants
    │
    ├── components/
    │   ├── Header.jsx          # App title, month, expense count
    │   ├── SummaryCards.jsx    # 4 stat cards
    │   ├── ExpenseForm.jsx     # Add + Edit form with validation
    │   ├── FiltersBar.jsx      # Category, date range, search filters
    │   ├── ExpenseTable.jsx    # Desktop table + mobile card list
    │   ├── ExpenseChart.jsx    # Chart.js doughnut via canvas ref
    │   ├── CategoryBadge.jsx   # Colour-coded category pill
    │   └── DeleteModal.jsx     # Confirmation modal (pure Tailwind)
    │
    └── pages/
        └── Dashboard.jsx       # Composes all components; owns page-level state
```

---

## What Works

- ✅ Full CRUD (add, view, edit, delete with confirmation)
- ✅ Filter by category, date range (this month / last month / custom / all), and text search
- ✅ Summary cards — total this month, highest expense, count, top category
- ✅ Doughnut chart — spending by category
- ✅ Form validation — positive amounts only, no future dates, category required
- ✅ Loading skeleton, empty state, and error state UI
- ✅ Responsive — table on desktop, card stack on mobile
- ✅ Indian Rupee formatting

## Known Limitations / Next Steps

- **No CSV export** — would add a utility that converts filtered expenses to a CSV blob and triggers a download.
- **No budget setting per category** — would extend the summary panel with a budget input and progress bar.
- **No persistence across restarts** — depends on the backend (JSON file or SQLite).
- **No tests** — would add Vitest + React Testing Library for the `useExpenses` hook and the `ExpenseForm` validation logic.
- **No authentication** — single-user as per the brief.
