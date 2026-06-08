// utils/formatters.js

export const CATEGORIES = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

/** Category colour map — used in chips and chart */
export const CATEGORY_COLORS = {
  Food: '#f97316',
  Transport: '#3b82f6',
  Bills: '#ef4444',
  Entertainment: '#a855f7',
  Other: '#6b7280',
};

/**
 * Format a number as Indian Rupee currency.
 * e.g. 1234.5 → ₹1,234.50
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format an ISO date string to a readable date.
 * e.g. "2025-08-01" → "1 Aug 2025"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Returns "YYYY-MM" for the current month.
 */
export function currentMonthKey() {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${m}`;
}

/**
 * Returns the full display name of the current month + year.
 * e.g. "August 2025"
 */
export function currentMonthLabel() {
  return new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

/**
 * Returns "YYYY-MM-DD" for today — used as the max date in form inputs.
 */
export function todayISO() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Given an array of expenses, compute summary stats.
 */
export function computeSummary(expenses) {
  const monthKey = currentMonthKey();

  const thisMonth = expenses.filter((e) => e.date && e.date.startsWith(monthKey));
  const totalThisMonth = thisMonth.reduce((sum, e) => sum + Number(e.amount), 0);

  const highest = expenses.reduce(
    (max, e) => (Number(e.amount) > Number(max?.amount ?? 0) ? e : max),
    null
  );

  // Aggregate per category
  const byCategory = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount);
  });

  const topCategory =
    Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';

  return { totalThisMonth, highest, byCategory, topCategory, count: expenses.length };
}
