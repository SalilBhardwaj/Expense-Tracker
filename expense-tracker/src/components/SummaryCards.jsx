// components/SummaryCards.jsx
import { formatCurrency, computeSummary, CATEGORY_COLORS } from '../utils/formatters.js';

function StatCard({ label, value, sub, accent }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col gap-1`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      <span className={`text-2xl font-bold ${accent || 'text-slate-800'}`}>{value}</span>
      {sub && <span className="text-xs text-slate-500 mt-1">{sub}</span>}
    </div>
  );
}

export default function SummaryCards({ expenses }) {
  const { totalThisMonth, highest, count, topCategory } = computeSummary(expenses);

  const topColor = topCategory !== '—'
    ? CATEGORY_COLORS[topCategory] || '#6b7280'
    : '#6b7280';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total This Month"
        value={formatCurrency(totalThisMonth)}
        accent="text-emerald-600"
      />
      <StatCard
        label="Highest Expense"
        value={highest ? formatCurrency(highest.amount) : '₹0'}
        sub={highest ? `${highest.category} — ${highest.note || 'No note'}` : null}
        accent="text-rose-500"
      />
      <StatCard
        label="No. of Expenses"
        value={count}
        sub="total logged"
      />
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Top Category</span>
        <div className="flex items-center gap-2 mt-1">
          <span
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ backgroundColor: topColor }}
          />
          <span className="text-2xl font-bold text-slate-800">{topCategory}</span>
        </div>
      </div>
    </div>
  );
}
