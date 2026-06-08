// components/ExpenseTable.jsx
// Responsive: table on desktop, card stack on mobile.

import { formatCurrency, formatDate } from '../utils/formatters.js';
import CategoryBadge from './CategoryBadge.jsx';

// ─── Skeleton row for loading state ───────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr>
      {[...Array(5)].map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-slate-100 rounded animate-pulse" style={{ width: `${60 + i * 10}%` }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyState({ hasFilters }) {
  return (
    <tr>
      <td colSpan={5}>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="text-5xl mb-4">{hasFilters ? '🔍' : '🧾'}</span>
          <p className="text-base font-semibold text-slate-700">
            {hasFilters ? 'No matching expenses' : 'No expenses yet'}
          </p>
          <p className="text-sm text-slate-400 mt-1">
            {hasFilters
              ? 'Try adjusting your filters.'
              : 'Add your first expense using the form above.'}
          </p>
        </div>
      </td>
    </tr>
  );
}

// ─── Mobile card (shown on small screens via CSS) ─────────────────────────────
function MobileCard({ expense, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <CategoryBadge category={expense.category} />
        <span className="text-base font-bold text-slate-800">{formatCurrency(expense.amount)}</span>
      </div>
      <p className="text-sm text-slate-500">{expense.note || <span className="italic">No note</span>}</p>
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(expense)}
            className="text-xs text-emerald-600 hover:text-emerald-800 font-medium border border-emerald-200 rounded-lg px-3 py-1"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(expense)}
            className="text-xs text-rose-500 hover:text-rose-700 font-medium border border-rose-200 rounded-lg px-3 py-1"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ExpenseTable({
  expenses,
  loading,
  error,
  hasFilters,
  onEdit,
  onDelete,
}) {
  // ── Error state ──
  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
        <span className="text-4xl block mb-3">⚠️</span>
        <p className="font-semibold text-rose-700">{error}</p>
        <p className="text-sm text-rose-400 mt-1">Check your connection and try refreshing.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* ── Mobile card list (hidden on md+) ── */}
      <div className="md:hidden flex flex-col gap-3 p-4">
        {loading
          ? [...Array(3)].map((_, i) => (
              <div key={i} className="h-28 bg-slate-100 rounded-xl animate-pulse" />
            ))
          : expenses.length === 0
          ? (
            <div className="flex flex-col items-center py-12 text-center">
              <span className="text-5xl mb-3">{hasFilters ? '🔍' : '🧾'}</span>
              <p className="font-semibold text-slate-700">
                {hasFilters ? 'No matching expenses' : 'No expenses yet'}
              </p>
            </div>
          )
          : expenses.map((e) => (
              <MobileCard key={e.id} expense={e} onEdit={onEdit} onDelete={onDelete} />
            ))}
      </div>

      {/* ── Desktop table (hidden on mobile) ── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr>
              {['Date', 'Category', 'Amount', 'Note', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonRow key={i} />)
              : expenses.length === 0
              ? <EmptyState hasFilters={hasFilters} />
              : expenses.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">
                      {formatDate(e.date)}
                    </td>
                    <td className="px-4 py-3">
                      <CategoryBadge category={e.category} />
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-slate-800 whitespace-nowrap">
                      {formatCurrency(e.amount)}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 max-w-xs truncate">
                      {e.note || <span className="italic text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onEdit(e)}
                          className="text-xs font-medium text-emerald-600 hover:text-emerald-800 border border-emerald-200 rounded-lg px-3 py-1.5 hover:bg-emerald-50"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(e)}
                          className="text-xs font-medium text-rose-500 hover:text-rose-700 border border-rose-200 rounded-lg px-3 py-1.5 hover:bg-rose-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
