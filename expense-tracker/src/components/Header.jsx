// components/Header.jsx
import { currentMonthLabel } from '../utils/formatters.js';

export default function Header({ totalCount }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* App branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-white text-lg font-bold">₹</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">ExpenseTrack</h1>
            <p className="text-xs text-slate-500">{currentMonthLabel()}</p>
          </div>
        </div>

        {/* Expense count badge */}
        <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2">
          <span className="text-sm text-slate-600 font-medium">
            {totalCount} {totalCount === 1 ? 'expense' : 'expenses'}
          </span>
        </div>
      </div>
    </header>
  );
}
