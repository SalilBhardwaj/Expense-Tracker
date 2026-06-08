# 💸 Spendwise — Mini Expense Tracker

> **Studio Graphene Assessment — Exercise 2: Mini Expense Tracker**

A full-stack expense tracking application built with React (Vite + TypeScript) on the frontend and Node.js (Express + TypeScript) on the backend. Users can log daily spending across categories, filter transactions, and see a live summary of where their money is going.

---

## Live Demo

| Service | URL |
|---|---|
| Frontend | _Deploy to Vercel — see deployment section_ |
| Backend | _Deploy to Render — see deployment section_ |

---

## Features

### Core
- ➕ Add expenses with amount, category, date, and optional note
- ✏️ Edit any existing expense inline
- 🗑️ Delete with a two-click confirmation prompt
- 📋 View all expenses sorted by date (newest first)
- 🔍 Filter by **category** and **date range** (This Month / Last Month / Custom)

### Summary & Insights
- 📊 This month's total spend
- 🏆 Highest single expense
- 📈 Top spending category
- 🍩 Donut chart — spending distribution by category
- 📉 Per-category progress bars showing relative spend

### Bonus
- 📥 Export visible expenses as CSV download
- ⚡ Loading skeletons while data fetches
- 🔔 Toast notifications for all actions
- 📱 Responsive — works on mobile

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend framework | React 18 + Vite | Fast HMR, modern tooling |
| Language | TypeScript | Type safety across the stack |
| Server state | TanStack Query v5 | Caching, loading states, cache invalidation |
| Forms | React Hook Form + Zod | Performant forms, shared validation schema |
| Styling | Tailwind CSS + shadcn/ui | Utility-first, accessible primitives |
| Charts | Recharts | Lightweight, composable React charts |
| Backend | Node.js + Express | Simple, well-understood REST framework |
| Storage | JSON file | Zero-config, meets brief requirements |
| Testing | Vitest + supertest + RTL | Fast, ESM-native test runner |
| HTTP client | Axios | Clean interceptors for error unwrapping |

---

## Project Structure

```
expense-tracker/
├── package.json              # Root: monorepo scripts
├── .gitignore
├── README.md
├── docs/
│   └── API.md                # Full API documentation
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts
│   └── src/
│       ├── index.ts           # Express app entry point
│       ├── types/
│       │   └── expense.ts     # Shared interfaces and DTOs
│       ├── middleware/
│       │   └── errorHandler.ts
│       ├── services/
│       │   ├── storage.ts     # JSON read/write abstraction
│       │   └── expenseService.ts  # Business logic (CRUD + summary)
│       ├── routes/
│       │   ├── expenses.ts    # All route handlers
│       │   └── expenses.test.ts   # API tests
│       └── utils/
│           └── validation.ts  # Zod schemas
└── client/
    ├── package.json
    ├── vite.config.ts         # Proxy + Vitest config
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── index.html             # Google Fonts (Syne, DM Sans, DM Mono)
    └── src/
        ├── main.tsx           # React root + QueryClientProvider
        ├── index.css          # CSS variables + Tailwind base
        ├── types/expense.ts   # Client types + color/icon maps
        ├── lib/
        │   ├── api.ts         # Axios instance + typed API methods
        │   ├── utils.ts       # formatCurrency, formatDate, date helpers
        │   └── validations.ts # Client-side Zod schema
        ├── hooks/
        │   ├── useExpenses.ts # TanStack Query hooks
        │   └── useExportCSV.ts
        ├── pages/
        │   └── App.tsx        # Main orchestrator page
        └── components/
            ├── ui/            # button, input, label, select, dialog, toast
            ├── Layout/        # Header
            ├── ExpenseForm/   # Controlled form (add + edit)
            ├── ExpenseFilters/ # Category + date range + CSV export
            ├── ExpenseList/   # Expense cards with delete confirm
            ├── SummaryPanel/  # Stat cards + category progress bars
            └── Charts/        # Recharts donut chart
```

---

## Setup & Running Locally

> **Prerequisites:** Node.js ≥ 18 installed. That's it.

### 1. Clone and install

```bash
git clone https://github.com/your-username/expense-tracker.git
cd expense-tracker
npm run install:all
```

### 2. Start both servers

```bash
npm run dev
```

This starts:
- **Backend** on `http://localhost:3001`
- **Frontend** on `http://localhost:5173`

The Vite dev server proxies all `/api` requests to the backend automatically.

### 3. Run tests

```bash
# All tests (server + client)
npm test

# Server tests only
npm run test --prefix server

# Client tests only
npm run test --prefix client
```

---

## Environment Variables

### Server (`server/.env`)
```
PORT=3001
CLIENT_URL=http://localhost:5173
```

### Client (`client/.env`)
```
VITE_API_URL=/api
```
> In production, set `VITE_API_URL=https://your-backend.onrender.com/api`

Copy the `.env.example` files and rename to `.env` in each directory.

---

## API Documentation

See [`docs/API.md`](./docs/API.md) for the complete reference.

**Quick summary:**

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/expenses` | List all (filterable by category, dateFrom, dateTo) |
| `GET` | `/api/expenses/summary` | Monthly totals + category breakdown |
| `GET` | `/api/expenses/:id` | Single expense |
| `POST` | `/api/expenses` | Create expense |
| `PATCH` | `/api/expenses/:id` | Update expense (partial) |
| `DELETE` | `/api/expenses/:id` | Delete expense |
| `GET` | `/health` | Health check |

---

## Deployment

### Frontend → Vercel

1. Push repository to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Set **Root Directory** to `client`
4. Set **Build Command** to `npm run build`
5. Set **Output Directory** to `dist`
6. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repository
3. Set **Root Directory** to `server`
4. Set **Build Command** to `npm install && npm run build`
5. Set **Start Command** to `npm start`
6. Add environment variables:
   - `PORT=3001`
   - `CLIENT_URL=https://your-frontend.vercel.app`

> ⚠️ Render's free tier spins down after inactivity. The JSON data file persists as long as the service is not redeployed. For persistent data across deploys, SQLite with a mounted disk is the next step.

---

## Known Limitations

- **No authentication:** Single-user, no login. The brief explicitly allows this.
- **JSON file storage:** Not safe for concurrent writes (multiple simultaneous requests). For production, SQLite or PostgreSQL would be used.
- **Data loss on Render redeploy:** The `data/expenses.json` file lives in the container and is wiped on each deploy. Adding a Render persistent disk or switching to SQLite resolves this.

---

## Future Improvements

- [ ] Persist data to SQLite using `better-sqlite3` for atomic writes
- [ ] Budget per category with a visual over-budget indicator (bonus requirement)
- [ ] Dark mode toggle
- [ ] Drag-to-reorder transactions
- [ ] Monthly trend bar chart (spending over last 6 months)
- [ ] User authentication with JWT for multi-user support
- [ ] E2E tests with Playwright
- [ ] Proper React error boundary components

---

## Notes on AI Tool Usage

AI tools (Claude, Copilot) were used to accelerate boilerplate generation for shadcn/ui primitive components and Recharts integration. All business logic, architecture decisions, API design, and validation strategy were authored and understood independently. Every line of code submitted can be explained in detail.
