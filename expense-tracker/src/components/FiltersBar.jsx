// components/FiltersBar.jsx
import { CATEGORIES } from '../utils/formatters.js';

const inputCls =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent';

export default function FiltersBar({ filters, setFilter, clearFilters, resultCount }) {
  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.dateRange !== 'thisMonth' ||
    filters.search !== '';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-rose-500 hover:text-rose-700 font-medium underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search notes…"
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            className={`${inputCls} pl-8 w-full`}
          />
        </div>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
          className={`${inputCls} w-full`}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Date range preset */}
        <select
          value={filters.dateRange}
          onChange={(e) => setFilter('dateRange', e.target.value)}
          className={`${inputCls} w-full`}
        >
          <option value="thisMonth">This Month</option>
          <option value="lastMonth">Last Month</option>
          <option value="custom">Custom Range</option>
          <option value="all">All Time</option>
        </select>

        {/* Result count badge */}
        <div className="flex items-center justify-center sm:justify-start">
          <span className="text-xs text-slate-500 bg-slate-100 rounded-full px-3 py-1.5">
            {resultCount} result{resultCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Custom date inputs — only show when custom is selected */}
      {filters.dateRange === 'custom' && (
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div>
            <label className="text-xs text-slate-500 mb-1 block">From</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilter('startDate', e.target.value)}
              className={`${inputCls} w-full`}
            />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">To</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilter('endDate', e.target.value)}
              className={`${inputCls} w-full`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
